"use client";

import React, { use } from "react";
import Link from "next/link";
import Badge from "@/components/ui/badge/Badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import dynamic from "next/dynamic";
import { ApexOptions } from "apexcharts";

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ConsumerDetail({ params }: PageProps) {
  // Extract id from params
  const resolvedParams = use(params as any) as any;
  const id = resolvedParams?.id || "uuid-101";

  // This is typically fetched from API using `id`
  const consumer = {
    id: id || "uuid-101",
    name: "Alex Johnson",
    phone: "+254 712 345 678",
    email: "alex.johnson@example.com",
    tier: "Gold",
    status: "Active" as const,
    walletBalance: 12500,
    lifetimeEarned: 24500,
    lifetimeRedeemed: 12000,
  };

  const earnedLogs = [
    { date: "Oct 24, 2026", source: "Summer Launch Scan (Code: X9A8)", points: "+500" },
    { date: "Oct 12, 2026", source: "Purchase: Premium Product Bundle", points: "+1,200" },
    { date: "Sep 05, 2026", source: "Dealer Q2 Bonus Allocation", points: "+5,000" },
  ];

  const redeemedLogs = [
    { date: "Sep 10, 2026", item: "Airtime 1000 KES", cost: "-3,000", currStatus: "Success" },
    { date: "Aug 02, 2026", item: "Branded Merchandise: Jacket", cost: "-9,000", currStatus: "Success" },
  ];

  const chartOptions: ApexOptions = {
    chart: {
      type: "area",
      fontFamily: "Satoshi, sans-serif",
      toolbar: { show: false },
    },
    colors: ["#217a99"],
    dataLabels: { enabled: false },
    stroke: { curve: "smooth", width: 2 },
    xaxis: {
      categories: ["May", "Jun", "Jul", "Aug", "Sep", "Oct"],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { style: { colors: "#6b7280" } },
    },
    yaxis: {
      labels: { style: { colors: "#6b7280" } },
    },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.4,
        opacityTo: 0.0,
        stops: [0, 100],
      },
    },
    grid: { borderColor: "#f3f4f6", strokeDashArray: 4, yaxis: { lines: { show: true } } },
  };

  const chartSeries = [
    {
      name: "Points Earned",
      data: [1500, 2200, 1800, 5000, 3000, 6700],
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link
            href="/consumers"
            className="p-2 rounded-full border border-gray-200 text-gray-500 hover:bg-gray-100 dark:border-gray-800 dark:hover:bg-gray-800 transition"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </Link>
          <div>
            <h2 className="text-xl font-bold text-gray-800 dark:text-white/90 flex items-center gap-2">
              {consumer.name}
              <Badge color={consumer.status === "Active" ? "success" : "error"} size="sm">
                {consumer.status}
              </Badge>
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              ID: {consumer.id} • {consumer.phone}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
           <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg shadow-theme-xs hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700 dark:hover:bg-gray-700 transition">
             Suspend Consumer
           </button>
           <button className="px-4 py-2 text-sm font-medium text-white bg-brand-500 rounded-lg shadow-theme-xs hover:bg-brand-600 transition">
             Edit Profile
           </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
          <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Master Wallet Balance</span>
          <h3 className="mt-2 text-3xl font-bold text-brand-600 dark:text-brand-400">
            {consumer.walletBalance.toLocaleString()} <span className="text-sm font-normal text-gray-400">pts</span>
          </h3>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
          <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Average Redemption Val</span>
          <h3 className="mt-2 text-2xl font-bold text-gray-800 dark:text-white/90">
            6,000 <span className="text-sm font-normal text-gray-400">pts</span>
          </h3>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
          <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Lifetime Points Earned</span>
          <h3 className="mt-2 text-2xl font-bold text-gray-800 dark:text-white/90">
            {consumer.lifetimeEarned.toLocaleString()} <span className="text-sm font-normal text-gray-400">pts</span>
          </h3>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
          <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Lifetime Points Redeemed</span>
          <h3 className="mt-2 text-2xl font-bold text-gray-800 dark:text-white/90">
            {consumer.lifetimeRedeemed.toLocaleString()} <span className="text-sm font-normal text-gray-400">pts</span>
          </h3>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] space-y-4">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90 pb-2">
          Points Velocity (Last 6 Months)
        </h3>
        <div className="h-[250px] w-full">
           <ReactApexChart options={chartOptions} series={chartSeries} type="area" height={250} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        
        {/* Points Accumulated */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] space-y-4">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90 border-b border-gray-100 dark:border-gray-800 pb-3">
            Points Earned Ledger
          </h3>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableCell isHeader className="font-medium text-xs text-gray-500">Date</TableCell>
                  <TableCell isHeader className="font-medium text-xs text-gray-500">Source Product/Campaign</TableCell>
                  <TableCell isHeader className="font-medium text-xs text-gray-500 text-end">Points</TableCell>
                </TableRow>
              </TableHeader>
              <TableBody>
                {earnedLogs.map((log, i) => (
                  <TableRow key={i}>
                    <TableCell className="py-3 text-xs text-gray-500 dark:text-gray-400">{log.date}</TableCell>
                    <TableCell className="py-3 text-sm text-gray-800 dark:text-gray-200">{log.source}</TableCell>
                    <TableCell className="py-3 text-sm font-semibold text-success-500 text-end">{log.points}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>

        {/* Points Redeemed */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] space-y-4">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90 border-b border-gray-100 dark:border-gray-800 pb-3">
            Points Redeemed Ledger
          </h3>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableCell isHeader className="font-medium text-xs text-gray-500">Date</TableCell>
                  <TableCell isHeader className="font-medium text-xs text-gray-500">Reward Item</TableCell>
                  <TableCell isHeader className="font-medium text-xs text-gray-500">Status</TableCell>
                  <TableCell isHeader className="font-medium text-xs text-gray-500 text-end">Cost</TableCell>
                </TableRow>
              </TableHeader>
              <TableBody>
                {redeemedLogs.map((log, i) => (
                  <TableRow key={i}>
                    <TableCell className="py-3 text-xs text-gray-500 dark:text-gray-400">{log.date}</TableCell>
                    <TableCell className="py-3 text-sm text-gray-800 dark:text-gray-200">{log.item}</TableCell>
                    <TableCell className="py-3 text-sm">
                      <span className="text-xs font-medium text-gray-600 bg-gray-100 px-2 py-0.5 rounded-full dark:bg-white/10 dark:text-gray-300">
                        {log.currStatus}
                      </span>
                    </TableCell>
                    <TableCell className="py-3 text-sm font-semibold text-error-500 text-end">{log.cost}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>

      </div>
    </div>
  );
}
