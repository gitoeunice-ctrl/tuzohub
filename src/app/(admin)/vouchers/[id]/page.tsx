"use client";

import React, { use } from "react";
import Link from "next/link";
import Badge from "@/components/ui/badge/Badge";
import { BoxCubeIcon, GroupIcon, PieChartIcon } from "@/icons";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function VoucherDetail({ params }: PageProps) {
  const resolvedParams = use(params as any) as any;
  const id = resolvedParams?.id || "v-001";

  // Mock Lifecycle Data
  const voucher = {
    id,
    serialNumber: "SN-9982-101",
    status: "REDEEMED",
    pointsValue: 150,
    batchNumber: "VB-2026-XQ1",
    campaign: "Summer Rewards 2026",
    product: "Premium Cement 50kg",
    createdAt: "March 12, 2026",
    timeline: [
      { status: "GENERATED", title: "Code Generated", description: "Voucher batch VB-2026-XQ1 printed and secured.", date: "Mar 12, 2026 • 09:00 AM", completed: true },
      { status: "ACTIVATED", title: "Batch Activated", description: "Admin authorized batch for market distribution.", date: "Mar 15, 2026 • 02:30 PM", completed: true },
      { status: "SHIPPED", title: "Distributed to Dealer", description: "Assigned to 'Hardware Master Ltd' for sale.", date: "Mar 20, 2026 • 11:15 AM", completed: true },
      { status: "SCANNED", title: "Customer Scan", description: "QR code scanned via USSD/Mobile by John Doe.", date: "Apr 05, 2026 • 10:40 AM", completed: true },
      { status: "REDEEMED", title: "Wallet Credited", description: "150 PTS successfully moved to consumer wallet.", date: "Apr 05, 2026 • 10:42 AM", completed: true },
    ]
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link
            href="/vouchers"
            className="p-2 rounded-full border border-gray-200 text-gray-500 hover:bg-gray-100 dark:border-gray-800 dark:hover:bg-gray-800 transition"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-gray-800 dark:text-white/90">
                Voucher Lifecycle Trace
              </h2>
              <Badge color="success" size="sm">{voucher.status}</Badge>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 font-mono uppercase tracking-tighter">
              Serial: {voucher.serialNumber}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: Asset Intelligence */}
        <div className="lg:col-span-2 space-y-6">
           
           {/* Info Cards */}
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
                 <div className="flex items-center gap-3 mb-2">
                    <PieChartIcon className="w-5 h-5 text-brand-500"/>
                    <span className="text-sm font-bold text-gray-500 uppercase">Points Payload</span>
                 </div>
                 <p className="text-2xl font-black text-gray-800 dark:text-white">{voucher.pointsValue} <span className="text-sm font-normal text-gray-400">PTS</span></p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
                 <div className="flex items-center gap-3 mb-2">
                    <BoxCubeIcon className="w-5 h-5 text-brand-500"/>
                    <span className="text-sm font-bold text-gray-500 uppercase">Product Mapping</span>
                 </div>
                 <p className="text-sm font-bold text-gray-800 dark:text-white">{voucher.product}</p>
                 <p className="text-xs text-gray-500 mt-1">Campaign: {voucher.campaign}</p>
              </div>
           </div>

           {/* The Innovative Timeline */}
           <div className="rounded-2xl border border-gray-200 bg-white p-8 dark:border-gray-800 dark:bg-white/[0.03]">
              <h3 className="text-lg font-bold text-gray-800 dark:text-white/90 mb-8 flex items-center gap-2">
                 <svg className="w-6 h-6 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                 Custody & Redemption Trail
              </h3>

              <div className="relative space-y-8">
                 {/* The Line */}
                 <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-gray-100 dark:bg-gray-800"></div>

                 {voucher.timeline.map((step, idx) => (
                    <div key={idx} className="relative pl-10">
                       {/* The Dot */}
                       <div className={`absolute left-0 top-1.5 w-[24px] h-[24px] rounded-full border-4 border-white dark:border-gray-900 z-10 ${step.completed ? 'bg-brand-500' : 'bg-gray-200 dark:bg-gray-700'}`}></div>
                       
                       <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1">
                          <div>
                             <h4 className={`text-sm font-bold ${step.completed ? 'text-gray-800 dark:text-gray-100' : 'text-gray-400'}`}>
                                {step.title}
                             </h4>
                             <p className="text-xs text-gray-500 mt-0.5">{step.description}</p>
                          </div>
                          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest bg-gray-50 dark:bg-gray-800/50 px-2 py-1 rounded-md">
                             {step.date}
                          </div>
                       </div>
                    </div>
                 ))}
              </div>
           </div>

        </div>

        {/* Right: Consumer/Dealer Interaction */}
        <div className="space-y-6">
           <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03]">
              <h3 className="text-sm font-bold text-gray-400 uppercase mb-4">Last Interaction</h3>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800">
                 <div className="p-3 rounded-full bg-brand-500/10 text-brand-500">
                    <GroupIcon className="w-5 h-5"/>
                 </div>
                 <div>
                    <p className="text-sm font-bold text-gray-800 dark:text-gray-100">John Doe</p>
                    <p className="text-xs text-gray-500">Redeeming Consumer</p>
                 </div>
              </div>
              <Link href="/consumers/uuid-101" className="block mt-4 text-center text-xs font-bold text-brand-500 hover:underline">
                 View Consumer Portfolio
              </Link>
           </div>

           <div className="rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 p-6 shadow-xl shadow-brand-500/20 text-white">
              <p className="text-xs font-bold uppercase opacity-80 mb-2">Audit Compliance</p>
              <p className="text-sm leading-relaxed">This physical asset check was verified via tamper-proof QR scanning on the USSD Gateway 2.0. No reversal possible after {voucher.timeline[4].date}.</p>
           </div>
        </div>

      </div>
    </div>
  );
}
