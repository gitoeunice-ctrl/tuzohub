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

interface VoucherItem {
  id: string;
  serialNumber: string;
  batchNumber: string;
  pointsValue: number;
  status: "PRINTED" | "ACTIVATED" | "REDEEMED" | "EXPIRED";
  lastAction: string;
}

export default function VoucherInventory() {
  const [searchTerm, setSearchTerm] = useState("");

  const vouchers: VoucherItem[] = [
    { id: "v-001", serialNumber: "SN-9982-101", batchNumber: "VB-2026-XQ1", pointsValue: 150, status: "REDEEMED", lastAction: "Today, 10:42 AM" },
    { id: "v-002", serialNumber: "SN-9982-102", batchNumber: "VB-2026-XQ1", pointsValue: 150, status: "ACTIVATED", lastAction: "Yesterday" },
    { id: "v-003", serialNumber: "SN-7721-405", batchNumber: "VB-2026-XQ2", pointsValue: 300, status: "PRINTED", lastAction: "2 days ago" },
    { id: "v-004", serialNumber: "SN-1120-880", batchNumber: "VB-2025-ZZ9", pointsValue: 50, status: "EXPIRED", lastAction: "Dec 2025" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "REDEEMED": return "success";
      case "ACTIVATED": return "primary";
      case "PRINTED": return "warning";
      case "EXPIRED": return "error";
      default: return "light";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white/90">
            Scratch Voucher Inventory
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Browse and query individual loyalty codes across all production batches.
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg shadow-theme-xs hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700 dark:hover:bg-gray-700 transition">
             Export Registry
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="mb-5 flex sm:items-center justify-between flex-col sm:flex-row gap-4">
          <div className="relative w-full max-w-sm">
            <input
              type="text"
              placeholder="Search Serial Number..."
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
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider">Serial #</TableCell>
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider">Batch Reference</TableCell>
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider">Points Value</TableCell>
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider">Status</TableCell>
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider">Last Activity</TableCell>
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider text-right pr-5">Audit</TableCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {vouchers
                .filter(v => v.serialNumber.toLowerCase().includes(searchTerm.toLowerCase()))
                .map((v) => (
                <TableRow key={v.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition">
                  <TableCell className="py-4 font-mono text-sm font-semibold text-gray-800 dark:text-white/90">
                    {v.serialNumber}
                  </TableCell>
                  <TableCell className="py-4">
                     <Link href={`/vouchers/batches`} className="text-xs font-mono font-medium text-brand-500 hover:underline">{v.batchNumber}</Link>
                  </TableCell>
                  <TableCell className="py-4 text-sm font-bold text-gray-800 dark:text-gray-200">
                    {v.pointsValue} <span className="text-xs font-normal text-gray-400">PTS</span>
                  </TableCell>
                  <TableCell className="py-4">
                    <Badge color={getStatusColor(v.status)} size="sm">
                      {v.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="py-4 text-sm text-gray-500 dark:text-gray-400">
                    {v.lastAction}
                  </TableCell>
                  <TableCell className="py-4 text-right pr-5">
                    <Link
                      href={`/vouchers/${v.id}`}
                      className="text-brand-500 hover:text-brand-600 transition text-sm font-bold hover:underline"
                    >
                      Lifecycle Trace
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
