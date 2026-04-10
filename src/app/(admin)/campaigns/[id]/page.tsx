"use client";

import React, { use } from "react";
import Link from "next/link";
import Badge from "@/components/ui/badge/Badge";
import dynamic from "next/dynamic";
import { ApexOptions } from "apexcharts";
import { Table, TableBody, TableCell, TableHeader, TableRow } from "@/components/ui/table";

const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function CampaignDetail({ params }: PageProps) {
  const resolvedParams = use(params as any) as any;
  const id = resolvedParams?.id || "c-101";

  // Mock data mapping to schema
  const campaign = {
    id,
    name: "Summer Rewards 2026",
    sponsor: "TuzoHub Direct",
    description: "Incentivize bulk purchasing during the summer slump.",
    status: "Active" as const,
    budget: 500000,
    issued: 420000,
    startDate: "2026-06-01",
    endDate: "2026-08-31",
  };

  const remaining = campaign.budget - campaign.issued;
  const utilization = Math.round((campaign.issued / campaign.budget) * 100);

  const rules = [
    { id: "r-1", action: "Scan Summer SKU Barcode", points: 50, frequency: "Unlimited", status: "Active" },
    { id: "r-2", action: "Daily Check-in", points: 5, frequency: "1/Day", status: "Active" },
    { id: "r-3", action: "Refer a Dealer", points: 500, frequency: "Unlimited", status: "Paused" },
  ];

  const donutOptions: ApexOptions = {
    chart: { type: "donut", fontFamily: "Satoshi, sans-serif" },
    colors: ["#217a99", "#f3f4f6"],
    labels: ["Points Issued", "Remaining Budget"],
    legend: { show: false },
    plotOptions: {
      pie: {
        donut: {
          size: "75%",
          labels: {
            show: true,
            name: { show: true, fontSize: "14px" },
            value: { show: true, fontSize: "20px", fontWeight: 700, formatter: (val) => `${Number(val).toLocaleString()}` },
            total: { show: true, showAlways: true, label: "Utilization", formatter: () => `${utilization}%` },
          },
        },
      },
    },
    dataLabels: { enabled: false },
    stroke: { show: false },
  };

  const donutSeries = [campaign.issued, remaining];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link
            href="/campaigns"
            className="p-2 rounded-full border border-gray-200 text-gray-500 hover:bg-gray-100 dark:border-gray-800 dark:hover:bg-gray-800 transition"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </Link>
          <div>
            <h2 className="text-xl font-bold text-gray-800 dark:text-white/90 flex items-center gap-2">
              {campaign.name}
              <Badge color={campaign.status === "Active" ? "success" : "warning"} size="sm">
                {campaign.status}
              </Badge>
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Funded by: <strong className="text-gray-700 dark:text-gray-300">{campaign.sponsor}</strong> • {campaign.startDate} to {campaign.endDate}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
           <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg shadow-theme-xs hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700 dark:hover:bg-gray-700 transition">
             Pause Campaign
           </button>
           <button className="px-4 py-2 text-sm font-medium text-white bg-brand-500 rounded-lg shadow-theme-xs hover:bg-brand-600 transition">
             Edit Configuration
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Financial KPI Dashboard */}
        <div className="lg:col-span-1 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03] flex flex-col justify-between">
          <div>
             <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90 border-b border-gray-100 dark:border-gray-800 pb-3 mb-4">
                Budget Allocation
             </h3>
             <div className="flex items-center justify-between mb-4">
               <div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold">Max Budget</p>
                  <p className="text-xl font-bold text-gray-800 dark:text-gray-100 mt-1">{campaign.budget.toLocaleString()}</p>
               </div>
               <div className="text-right">
                  <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold">Remaining</p>
                  <p className="text-xl font-bold text-brand-500 mt-1">{remaining.toLocaleString()}</p>
               </div>
             </div>
          </div>
          
          <div className="flex justify-center my-4">
             <ReactApexChart options={donutOptions} series={donutSeries} type="donut" height={220} width="100%" />
          </div>
        </div>

        {/* Earning Rules Builder */}
        <div className="lg:col-span-2 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03] flex flex-col">
          <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-3 mb-4">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
              Point Rules Engine
            </h3>
            <button className="text-sm font-medium text-brand-500 hover:text-brand-600 transition flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
              Add Rule
            </button>
          </div>

          <div className="flex-1 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableCell isHeader className="font-medium text-xs text-gray-500">Trigger Action</TableCell>
                  <TableCell isHeader className="font-medium text-xs text-gray-500">Emission</TableCell>
                  <TableCell isHeader className="font-medium text-xs text-gray-500">Frequency Limit</TableCell>
                  <TableCell isHeader className="font-medium text-xs text-gray-500">Status</TableCell>
                  <TableCell isHeader className="font-medium text-xs text-gray-500 text-right">Edit</TableCell>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rules.map((rule) => (
                  <TableRow key={rule.id}>
                    <TableCell className="py-3 text-sm font-medium text-gray-800 dark:text-gray-200">{rule.action}</TableCell>
                    <TableCell className="py-3 text-sm font-semibold text-success-500">+{rule.points} pts</TableCell>
                    <TableCell className="py-3 text-sm text-gray-500 dark:text-gray-400">{rule.frequency}</TableCell>
                    <TableCell className="py-3">
                      <Badge color={rule.status === "Active" ? "success" : "light"} size="sm">
                        {rule.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="py-3 text-right">
                       <button className="text-gray-400 hover:text-brand-500 transition">
                         <svg className="w-5 h-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" /></svg>
                       </button>
                    </TableCell>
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
