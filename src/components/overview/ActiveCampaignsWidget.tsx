"use client";
import React from "react";
import Badge from "../ui/badge/Badge";

interface CampaignData {
  id: string;
  name: string;
  budget: number;
  issued: number;
  status: "Active" | "Ending Soon";
}

const campaigns: CampaignData[] = [
  {
    id: "c-1",
    name: "Summer Launch 2026",
    budget: 150000,
    issued: 125000,
    status: "Ending Soon",
  },
  {
    id: "c-2",
    name: "Dealer Q2 Bonus",
    budget: 500000,
    issued: 150000,
    status: "Active",
  },
  {
    id: "c-3",
    name: "Consumer Sign-up Reward",
    budget: 100000,
    issued: 20000,
    status: "Active",
  },
];

export default function ActiveCampaignsWidget() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6 w-full h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
          Active Campaigns
        </h3>
        <button className="text-sm font-medium text-brand-500 hover:text-brand-600 dark:text-brand-400">
          View All
        </button>
      </div>

      <div className="space-y-6">
        {campaigns.map((c) => {
          const percent = Math.round((c.issued / c.budget) * 100);
          return (
            <div key={c.id} className="group">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h4 className="font-medium text-gray-800 text-theme-sm dark:text-white/90">
                    {c.name}
                  </h4>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {c.issued.toLocaleString()} / {c.budget.toLocaleString()} pts
                  </span>
                </div>
                <Badge color={c.status === "Active" ? "success" : "warning"}>
                  {c.status}
                </Badge>
              </div>
              <div className="w-full h-2 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ease-out ${
                    percent > 80 ? "bg-warning-500" : "bg-brand-500"
                  }`}
                  style={{ width: `${percent}%` }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
