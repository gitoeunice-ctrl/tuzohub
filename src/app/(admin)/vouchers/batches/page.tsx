"use client";

import React, { useState } from "react";
import Link from "next/link";
import Badge from "@/components/ui/badge/Badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface VoucherBatchItem {
  id: string;
  batchNumber: string;
  campaign: string;
  product: string;
  quantity: number;
  generated: number;
  isActivated: boolean;
  expiryDate: string;
  status: "ACTIVE" | "PENDING" | "EXPIRED";
}

export default function VoucherBatchesList() {
  const [searchTerm, setSearchTerm] = useState("");

  const voucherBatches: VoucherBatchItem[] = [
    { id: "vb-001", batchNumber: "VB-2026-XQ1", campaign: "Summer Rewards 2026", product: "Premium Cement 50kg", quantity: 10000, generated: 10000, isActivated: true, expiryDate: "2026-12-31", status: "ACTIVE" },
    { id: "vb-002", batchNumber: "VB-2026-XQ2", campaign: "Holiday Mega Promo", product: "WeatherGuard Paint 20L", quantity: 5000, generated: 0, isActivated: false, expiryDate: "2027-01-15", status: "PENDING" },
    { id: "vb-003", batchNumber: "VB-2025-ZZ9", campaign: "Old Campaign 2025", product: "All Products", quantity: 20000, generated: 20000, isActivated: true, expiryDate: "2025-12-01", status: "EXPIRED" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "ACTIVE": return "success";
      case "PENDING": return "warning";
      case "EXPIRED": return "error";
      default: return "light";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white/90">
            Digital Voucher Batches
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Generate and activate scratch-code batches for campaign-driven reward emissions.
          </p>
        </div>
        
        <button
          className="px-5 py-2.5 text-sm font-medium text-white bg-brand-500 rounded-lg shadow-theme-xs hover:bg-brand-600 transition flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          Generate Codes
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="mb-5 flex sm:items-center justify-between flex-col sm:flex-row gap-4">
          <div className="relative w-full max-sm:max-w-none max-w-sm">
            <input
              type="text"
              placeholder="Search by Batch # or Campaign..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-transparent px-4 py-2.5 pl-10 text-sm text-gray-800 focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-500/10 dark:border-gray-800 dark:text-white/90"
            />
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider">Batch #</TableCell>
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider">Linked Campaign</TableCell>
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider">Product</TableCell>
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider">Utilization</TableCell>
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider">Status</TableCell>
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider text-right pr-5">Expiry</TableCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {voucherBatches
                .filter(vb => vb.batchNumber.toLowerCase().includes(searchTerm.toLowerCase()) || vb.campaign.toLowerCase().includes(searchTerm.toLowerCase()))
                .map((vb) => {
                  const utilization = vb.quantity > 0 ? Math.round((vb.generated / vb.quantity) * 100) : 0;
                  
                  return (
                    <TableRow key={vb.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition">
                      <TableCell className="py-4 font-mono text-sm font-semibold text-gray-800 dark:text-white/90">
                        {vb.batchNumber}
                      </TableCell>
                      <TableCell className="py-4 text-sm font-medium text-gray-800 dark:text-gray-200">
                        {vb.campaign}
                      </TableCell>
                      <TableCell className="py-4 text-xs font-medium text-gray-500 italic">
                        {vb.product}
                      </TableCell>
                      <TableCell className="py-4">
                         <div className="flex items-center gap-3">
                            <div className="w-24 h-2 bg-gray-100 rounded-full dark:bg-gray-800">
                               <div 
                                 className={`h-full rounded-full ${utilization === 100 ? 'bg-success-500' : 'bg-brand-500'}`}
                                 style={{ width: `${utilization}%` }}
                               ></div>
                            </div>
                            <span className="text-xs font-medium text-gray-500">{utilization}%</span>
                         </div>
                      </TableCell>
                      <TableCell className="py-4">
                        <Badge color={getStatusColor(vb.status)} size="sm">
                          {vb.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="py-4 text-right pr-5 text-sm font-medium text-gray-500">
                        {vb.expiryDate}
                      </TableCell>
                    </TableRow>
                  );
                })}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
