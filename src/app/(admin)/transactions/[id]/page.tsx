"use client";

import React, { use } from "react";
import Link from "next/link";
import Badge from "@/components/ui/badge/Badge";
import { ArrowDownIcon, ArrowUpIcon, BoxCubeIcon, GroupIcon } from "@/icons";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function TransactionDetail({ params }: PageProps) {
  const resolvedParams = use(params as any) as any;
  const id = resolvedParams?.id || "tx-501";

  // Mock data mapping to schema
  const tx = {
    id,
    hash: "0x8F9A2C1D4E3B31",
    date: "April 05, 2026 • 10:42 AM",
    status: "Success",
    entry: "CREDIT" as const,
    category: "PURCHASE",
    amount: 150,
    balanceBefore: 1250,
    balanceAfter: 1400,
    description: "Points emission triggered by Premium Cement scan.",
    providerRef: "ERP-INV-99210",
    idempotencyKey: "idem-abc-123",
    consumer: {
      id: "c-101",
      name: "John Doe",
      phone: "+254 711 223 344",
      loyaltyNo: "L-9982",
    },
    product: {
      id: "p-101",
      sku: "TZ-50KG-CEM",
      name: "Premium Cement 50kg",
    },
    campaign: {
      id: "camp-001",
      name: "Summer Rewards 2026",
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link
            href="/transactions"
            className="p-2 rounded-full border border-gray-200 text-gray-500 hover:bg-gray-100 dark:border-gray-800 dark:hover:bg-gray-800 transition"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-gray-800 dark:text-white/90">
                Transaction Audit
              </h2>
              <span className="text-gray-400 font-mono text-sm">#{tx.hash}</span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Receipt generated on {tx.date}
            </p>
          </div>
        </div>
        
        <div className="flex gap-3">
           <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg shadow-theme-xs hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700 dark:hover:bg-gray-700 transition">
             Download PDF
           </button>
           <button className="px-4 py-2 text-sm font-medium text-white bg-brand-500 rounded-lg shadow-theme-xs hover:bg-brand-600 transition">
             Report Issue
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         
         {/* Main Receipt Column */}
         <div className="lg:col-span-2 space-y-6">
            
            {/* Accounting Card */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03]">
               <h3 className="text-base font-semibold text-gray-800 dark:text-white/90 border-b border-gray-100 dark:border-gray-800 pb-3 mb-5">
                  Accounting Detail
               </h3>
               
               <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                  <div className="flex items-center gap-4">
                     <div className={`p-4 rounded-2xl ${tx.entry === 'CREDIT' ? 'bg-success-50 text-success-600 dark:bg-success-500/10 dark:text-success-400' : 'bg-error-50 text-error-600 dark:bg-error-500/10 dark:text-error-400'}`}>
                        {tx.entry === 'CREDIT' ? <ArrowUpIcon className="w-8 h-8"/> : <ArrowDownIcon className="w-8 h-8"/>}
                     </div>
                     <div>
                        <p className="text-sm text-gray-500 uppercase tracking-widest font-bold">{tx.entry}</p>
                        <p className={`text-3xl font-black ${tx.entry === 'CREDIT' ? 'text-success-600' : 'text-error-600'}`}>
                           {tx.entry === 'CREDIT' ? '+' : '-'}{tx.amount.toLocaleString()} <span className="text-lg font-normal text-gray-400">PTS</span>
                        </p>
                     </div>
                  </div>

                  <div className="w-full md:w-auto grid grid-cols-2 gap-8 p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800">
                     <div>
                        <p className="text-xs text-gray-500 uppercase font-bold">Balance Before</p>
                        <p className="text-lg font-bold text-gray-800 dark:text-gray-200">{tx.balanceBefore.toLocaleString()}</p>
                     </div>
                     <div>
                        <p className="text-xs text-gray-500 uppercase font-bold">Balance After</p>
                        <p className="text-lg font-bold text-brand-500">{tx.balanceAfter.toLocaleString()}</p>
                     </div>
                  </div>
               </div>

               <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-800 text-sm text-gray-600 dark:text-gray-400 leading-relaxed italic">
                  "{tx.description}"
               </div>
            </div>

            {/* Technical Metadata */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03]">
               <h3 className="text-base font-semibold text-gray-800 dark:text-white/90 border-b border-gray-100 dark:border-gray-800 pb-3 mb-5">
                  Technical Trace
               </h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
                  <div className="flex justify-between border-b border-gray-50 dark:border-gray-800/50 pb-2">
                     <span className="text-sm text-gray-500">Provider Reference</span>
                     <span className="text-sm font-mono font-medium text-gray-800 dark:text-gray-200">{tx.providerRef}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-50 dark:border-gray-800/50 pb-2">
                     <span className="text-sm text-gray-500">Idempotency Key</span>
                     <span className="text-sm font-mono font-medium text-gray-800 dark:text-gray-200">{tx.idempotencyKey}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-50 dark:border-gray-800/50 pb-2">
                     <span className="text-sm text-gray-500">Transaction Status</span>
                     <Badge color="success" size="sm">{tx.status}</Badge>
                  </div>
                  <div className="flex justify-between border-b border-gray-50 dark:border-gray-800/50 pb-2">
                     <span className="text-sm text-gray-500">Emission Category</span>
                     <span className="text-sm font-bold text-gray-800 dark:text-gray-200 uppercase">{tx.category}</span>
                  </div>
               </div>
            </div>

         </div>

         {/* Sidebar/Impact Column */}
         <div className="space-y-6">
            
            {/* Target Consumer */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03]">
               <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
                     <GroupIcon className="w-5 h-5 text-gray-600 dark:text-gray-400"/>
                  </div>
                  <h4 className="font-bold text-gray-800 dark:text-white/90 text-sm">Consumer Impact</h4>
               </div>
               <div className="space-y-1">
                  <p className="text-sm font-bold text-gray-800 dark:text-gray-100">{tx.consumer.name}</p>
                  <p className="text-xs text-gray-500">{tx.consumer.phone}</p>
                  <p className="text-xs font-mono text-brand-500 mt-2">Loyalty ID: {tx.consumer.loyaltyNo}</p>
               </div>
               <Link href={`/consumers/${tx.consumer.id}`} className="block mt-4 text-center text-xs font-bold text-brand-500 hover:text-brand-600 transition">
                  View Full Profile
               </Link>
            </div>

            {/* Source & Campaign */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03]">
               <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
                     <BoxCubeIcon className="w-5 h-5 text-gray-600 dark:text-gray-400"/>
                  </div>
                  <h4 className="font-bold text-gray-800 dark:text-white/90 text-sm">Emission Source</h4>
               </div>
               <div className="space-y-4">
                  <div>
                     <p className="text-[11px] text-gray-400 uppercase font-black mb-1">Product SKU</p>
                     <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{tx.product.name}</p>
                     <p className="text-xs font-mono text-gray-400">{tx.product.sku}</p>
                  </div>
                  <div>
                     <p className="text-[11px] text-gray-400 uppercase font-black mb-1">Campaign Linked</p>
                     <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{tx.campaign.name}</p>
                  </div>
               </div>
            </div>

         </div>

      </div>
    </div>
  );
}
