import { db } from "../db";
import { transactions, pointLots, redemptionsQueue } from "../db/schema";
import { WalletRepository } from "../db/repositories/wallet.repo";
import { sql, eq, and, desc, gte, lte, count } from "drizzle-orm";
import { CampaignEngine, PurchaseContext } from "./campaign.engine";
import { tenants } from "../db/schema";

export class LoyaltyService {
  /**
   * Processes a point earning event (Purchase, Promotion, etc.)
   */
  static async processEarning(
    params: {
      tenantId: string;
      consumerId: string;
      points: string;
      actionCategory: string;
      description?: string;
      expiryMonths?: number;
      campaignId?: string;
    },
    tx: any // Using 'any' to accommodate both db and tx
  ) {
    const { tenantId, consumerId, points, actionCategory, description, expiryMonths = 12, campaignId } = params;

    // 1. Get Wallet
    let wallet = await WalletRepository.findByOwner(tenantId, consumerId, "CONSUMER");
    if (!wallet) {
      throw new Error("Consumer wallet not found");
    }

    // 2. Calculate Expiry
    const expiresAt = new Date();
    expiresAt.setMonth(expiresAt.getMonth() + expiryMonths);

    // 3. Create Transaction
    const [transaction] = await tx
      .insert(transactions)
      .values({
        tenantId,
        walletId: wallet.id,
        campaignId,
        accountingEntry: "CREDIT",
        actionCategory,
        pointsAmount: points,
        balanceAfter: (parseFloat(wallet.pointsBalance) + parseFloat(points)).toString(),
        expiresAt,
        description,
      })
      .returning();

    // 4. Create Point Lot (FIFO Record)
    await tx.insert(pointLots).values({
      tenantId,
      transactionId: transaction.id,
      originalAmount: points,
      remainingAmount: points,
      expiresAt,
    });

    // 5. Update Wallet Balance (Optimistic Locking)
    await WalletRepository.updateBalance(tx, wallet.id, points, wallet.version);

    return transaction;
  }

  /**
   * Processes a purchase event, automatically evaluating campaigns and rules.
   */
  static async processPurchase(
    context: PurchaseContext,
    tx: any = db
  ) {
    // 1. Find applicable campaign
    const campaign = await CampaignEngine.findApplicableCampaign(context, tx);

    // 2. Fetch tenant default conversion or campaign override
    // For now, let's assume a default of 1 point per currency unit if no campaign
    const pointsAmount = CampaignEngine.calculatePoints(context.totalAmount, campaign);

    // 3. Delegate to processEarning
    return await this.processEarning(
      {
        tenantId: context.tenantId,
        consumerId: context.consumerId,
        points: pointsAmount.toString(),
        actionCategory: "PURCHASE",
        description: campaign ? `Earned via campaign: ${campaign.name}` : "Standard purchase earning",
        campaignId: campaign?.id,
      },
      tx
    );
  }


  /**
   * Processes a points redemption (Spending points)
   * Implements FIFO logic to spend oldest points first
   */
  static async processRedemption(
    params: {
      tenantId: string;
      consumerId: string;
      pointsToRedeem: string;
      rewardItemId: string;
      destinationAccount: string;
      amountValue: string;
      currencyCode: string;
      fulfillmentMode: "AUTOMATED_PAYOUT" | "INTERNAL_VOUCHER" | "MANUAL_FULFILLMENT";
      description?: string;
    },
    tx: any
  ) {
    const { 
      tenantId, consumerId, pointsToRedeem, rewardItemId, description,
      destinationAccount, amountValue, currencyCode, fulfillmentMode
    } = params;
    const amountToSpend = parseFloat(pointsToRedeem);

    // 1. Get Wallet
    const wallet = await WalletRepository.findByOwner(tenantId, consumerId, "CONSUMER");
    if (!wallet || parseFloat(wallet.pointsBalance) < amountToSpend) {
      throw new Error("Insufficient points balance");
    }

    // 2. FIFO Logic: Find active lots sorted by expiry
    const activeLots = await tx.query.pointLots.findMany({
      where: and(
        eq(pointLots.tenantId, tenantId),
        sql`remaining_amount > 0 AND expires_at > NOW()`
      ),
      orderBy: (lots: any, { asc }: any) => [asc(lots.expiresAt)],
    });

    let remainingToSpend = amountToSpend;
    for (const lot of activeLots) {
      if (remainingToSpend <= 0) break;

      const lotAmount = parseFloat(lot.remainingAmount);
      const spendFromThisLot = Math.min(lotAmount, remainingToSpend);

      await tx
        .update(pointLots)
        .set({
          remainingAmount: (lotAmount - spendFromThisLot).toString(),
        })
        .where(eq(pointLots.id, lot.id));

      remainingToSpend -= spendFromThisLot;
    }

    if (remainingToSpend > 0) {
      throw new Error("Insufficient valid (unexpired) points lots to fulfill redemption");
    }

    // 3. Create Transaction Record
    const [transaction] = await tx
      .insert(transactions)
      .values({
        tenantId,
        walletId: wallet.id,
        accountingEntry: "DEBIT",
        actionCategory: "REDEMPTION",
        pointsAmount: pointsToRedeem,
        balanceAfter: (parseFloat(wallet.pointsBalance) - amountToSpend).toString(),
        description,
      })
      .returning();

    // 4. Update Wallet Balance
    await WalletRepository.updateBalance(tx, wallet.id, `-${pointsToRedeem}`, wallet.version);

    // 5. Enqueue for Automation
    const [queueItem] = await tx
      .insert(redemptionsQueue)
      .values({
        tenantId,
        consumerId,
        transactionId: transaction.id,
        rewardItemId,
        destinationAccount,
        amountValue,
        currencyCode,
        fulfillmentMode,
        status: "PENDING",
      })
      .returning();

    return { transaction, queueItem };
  }

  // ─── READ METHODS ─────────────────────────────────────────────────────────

  /**
   * Returns the wallet snapshot for a consumer: current balance + lifetime earned.
   */
  static async getBalance(tenantId: string, consumerId: string) {
    const wallet = await WalletRepository.findByOwner(tenantId, consumerId, "CONSUMER");
    if (!wallet) throw new Error("Consumer wallet not found");

    return {
      consumerId,
      pointsBalance: wallet.pointsBalance,
      lifetimePointsEarned: wallet.lifetimePointsEarned,
      currency: "PTS",
      walletId: wallet.id,
      updatedAt: wallet.updatedAt,
    };
  }

  /**
   * Returns paginated transaction history for a consumer wallet.
   * Supports optional filters: type (CREDIT | DEBIT), from, to date range.
   */
  static async getTransactionHistory(params: {
    tenantId: string;
    consumerId: string;
    page: number;
    limit: number;
    type?: "CREDIT" | "DEBIT";
    from?: Date;
    to?: Date;
  }) {
    const { tenantId, consumerId, page, limit, type, from, to } = params;

    // Resolve wallet first
    const wallet = await WalletRepository.findByOwner(tenantId, consumerId, "CONSUMER");
    if (!wallet) throw new Error("Consumer wallet not found");

    // Build dynamic where conditions
    const conditions = [
      eq(transactions.tenantId, tenantId),
      eq(transactions.walletId, wallet.id),
    ];
    if (type) conditions.push(eq(transactions.accountingEntry, type));
    if (from) conditions.push(gte(transactions.createdAt, from));
    if (to)   conditions.push(lte(transactions.createdAt, to));

    const where = and(...conditions);
    const offset = (page - 1) * limit;

    // Fetch page + total count in parallel
    const [rows, totalResult] = await Promise.all([
      db.query.transactions.findMany({
        where,
        orderBy: [desc(transactions.createdAt)],
        limit,
        offset,
      }),
      db.select({ total: count() }).from(transactions).where(where),
    ]);

    const total = totalResult[0]?.total ?? 0;

    return {
      data: rows,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNextPage: page * limit < total,
      },
    };
  }
}
