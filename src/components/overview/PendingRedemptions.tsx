"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";
import Badge from "../ui/badge/Badge";
import { ArrowDownIcon } from "@/icons";

// Domain Specific Interface
interface RedemptionRequest {
  id: string;
  consumerName: string;
  loyaltyTier: string;
  rewardItem: string;
  fulfillmentMode: string;
  pointsAmount: string;
  status: "Pending" | "Processing" | "Success" | "Failed";
}

const mockRedemptions: RedemptionRequest[] = [
  {
    id: "RED-1002",
    consumerName: "Alex Johnson",
    loyaltyTier: "Gold",
    rewardItem: "$50 Store Credit",
    fulfillmentMode: "WALLET_BANKING",
    pointsAmount: "5,000 pts",
    status: "Success",
  },
  {
    id: "RED-1003",
    consumerName: "Maria Garcia",
    loyaltyTier: "Platinum",
    rewardItem: "Airtime 1000 KES",
    fulfillmentMode: "INSTANT",
    pointsAmount: "1,200 pts",
    status: "Pending",
  },
  {
    id: "RED-1004",
    consumerName: "John Doe",
    loyaltyTier: "Silver",
    rewardItem: "Physical Merchandise: Cap",
    fulfillmentMode: "WALLET_BANKING",
    pointsAmount: "800 pts",
    status: "Processing",
  },
  {
    id: "RED-1005",
    consumerName: "Dennis Smith",
    loyaltyTier: "Bronze",
    rewardItem: "Mobile Money Transfer",
    fulfillmentMode: "INSTANT",
    pointsAmount: "10,000 pts",
    status: "Failed",
  },
];

export default function PendingRedemptions() {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-4 pb-3 pt-4 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6">
      <div className="flex flex-col gap-2 mb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Recent Redemptions Queue
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-theme-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200">
            See all
          </button>
        </div>
      </div>
      <div className="max-w-full overflow-x-auto">
        <Table>
          <TableHeader className="border-gray-100 dark:border-gray-800 border-y">
            <TableRow>
              <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                Consumer
              </TableCell>
              <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                Reward Item
              </TableCell>
              <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                Fulfillment Type
              </TableCell>
              <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                Points Cost
              </TableCell>
              <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                Status
              </TableCell>
            </TableRow>
          </TableHeader>

          <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
            {mockRedemptions.map((req) => (
              <TableRow key={req.id}>
                <TableCell className="py-3">
                  <div className="flex flex-col">
                    <p className="font-medium text-gray-800 text-theme-sm dark:text-white/90">
                      {req.consumerName}
                    </p>
                    <span className="text-gray-500 text-theme-xs dark:text-gray-400">
                      Tier: {req.loyaltyTier}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="py-3 text-gray-800 text-theme-sm dark:text-gray-300">
                  {req.rewardItem}
                </TableCell>
                <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                  {req.fulfillmentMode}
                </TableCell>
                <TableCell className="py-3 font-medium text-gray-800 text-theme-sm dark:text-white/90">
                  {req.pointsAmount}
                </TableCell>
                <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                  <Badge
                    size="sm"
                    color={
                      req.status === "Success"
                        ? "success"
                        : req.status === "Pending"
                        ? "warning"
                        : req.status === "Processing"
                        ? "primary"
                        : "error"
                    }
                  >
                    {req.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
