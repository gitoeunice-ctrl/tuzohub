import { db } from "../db";
import { consumers, wallets, transactions } from "../db/schema";
import { eq, desc, and } from "drizzle-orm";

export class ConsumerService {
  /**
   * Fetches detailed consumer profile including loyalty tier information
   */
  static async getProfile(consumerId: string, tx: any = db) {
    return await tx.query.consumers.findFirst({
      where: eq(consumers.id, consumerId),
      with: {
        loyaltyTier: true,
        town: true,
      },
    });
  }

  /**
   * Fetches the consumer's loyalty dashboard data
   */
  static async getDashboard(tenantId: string, consumerId: string, tx: any = db) {
    // 1. Get Wallet
    const wallet = await tx.query.wallets.findFirst({
      where: and(
        eq(wallets.tenantId, tenantId),
        eq(wallets.ownerId, consumerId),
        eq(wallets.ownerType, "CONSUMER")
      ),
    });

    // 2. Get Recent Transactions (Last 5)
    const recentTransactions = await tx.query.transactions.findMany({
      where: and(
        eq(transactions.tenantId, tenantId),
        eq(transactions.walletId, wallet?.id || "")
      ),
      orderBy: [desc(transactions.createdAt)],
      limit: 5,
    });

    // 3. Get Consumer and Tier
    const consumer = await this.getProfile(consumerId, tx);

    return {
      wallet: {
        balance: wallet?.pointsBalance || "0",
        lifetimeEarned: wallet?.lifetimePointsEarned || "0",
      },
      consumer: {
        id: consumer?.id,
        loyaltyNumber: consumer?.loyaltyNumber,
        tier: consumer?.loyaltyTier?.name || "Standard",
        firstName: consumer?.firstName,
        lastName: consumer?.lastName,
      },
      recentTransactions,
    };
  }
}
