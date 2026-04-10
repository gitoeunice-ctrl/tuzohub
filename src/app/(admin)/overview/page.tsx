import type { Metadata } from "next";
import React from "react";
import OverviewMetrics from "@/components/overview/OverviewMetrics";
import CampaignPointsChart from "@/components/overview/CampaignPointsChart";
import PendingRedemptions from "@/components/overview/PendingRedemptions";
import ActiveCampaignsWidget from "@/components/overview/ActiveCampaignsWidget";
import TenantWalletEconomy from "@/components/overview/TenantWalletEconomy";

export const metadata: Metadata = {
  title: "Overview | TuzoHub Loyalty OS",
  description: "TuzoHub Loyalty and Rewards platform overview",
};

export default function Overview() {
  return (
    <div className="grid grid-cols-12 gap-4 md:gap-6">
      <div className="col-span-12 space-y-6 xl:col-span-7">
        {/* Core Metrics: Points Issued, Active Campaigns, Vendors */}
        <OverviewMetrics />

        {/* Burn-rate & Emissions Chart */}
        <CampaignPointsChart />
      </div>

      <div className="col-span-12 space-y-6 xl:col-span-5">
        <TenantWalletEconomy />
        <ActiveCampaignsWidget />
      </div>

      <div className="col-span-12 xl:col-span-12">
        {/* Redemptions queue list */}
        <PendingRedemptions />
      </div>
    </div>
  );
}
