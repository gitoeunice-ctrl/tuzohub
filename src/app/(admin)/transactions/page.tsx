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
import { ArrowDownIcon, ArrowUpIcon } from "@/icons";

interface TransactionItem {
  id: string;
  txHash: string;
  date: string;
  entity: string;
  role: string;
  entry: "CREDIT" | "DEBIT";
  category: "PURCHASE" | "REDEMPTION" | "REVERSAL";
  amount: number;
}

export default function TransactionsLedger() {
  const [searchTerm, setSearchTerm] = useState("");

  const transactions: TransactionItem[] = [
    { id: "tx-501", txHash: "0x8F9A...B31", date: "Today, 10:42 AM", entity: "John Doe", role: "Consumer", entry: "CREDIT", category: "PURCHASE", amount: 150 },
    { id: "tx-502", txHash: "0x9E2B...F14", date: "Today, 09:15 AM", entity: "Sarah Smith", role: "Consumer", entry: "DEBIT", category: "REDEMPTION", amount: 5000 },
    { id: "tx-503", txHash: "0x3D1A...C99", date: "Yesterday, 04:30 PM", entity: "Hardware Master Ltd", role: "Dealer", entry: "CREDIT", category: "PURCHASE", amount: 3000 },
    { id: "tx-504", txHash: "0x1A4C...A22", date: "Yesterday, 02:11 PM", entity: "James Wilson", role: "Consumer", entry: "DEBIT", category: "REVERSAL", amount: 150 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white/90">
            Financial Ledger
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Immutable tracking of all point emissions and wallet deductions.
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg shadow-theme-xs hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700 dark:hover:bg-gray-700 transition flex items-center gap-2">
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
             Filters
          </button>
          <button className="px-4 py-2 text-sm font-medium text-brand-700 bg-brand-50 border border-brand-100 rounded-lg shadow-theme-xs hover:bg-brand-100 dark:bg-brand-500/10 dark:text-brand-400 dark:border-brand-500/20 dark:hover:bg-brand-500/20 transition flex items-center gap-2">
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
             Export CSV
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
             <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Volume Handled (24h)</p>
             <h3 className="text-2xl font-bold text-gray-800 dark:text-white/90 mt-2">14,250 <span className="text-sm font-normal text-gray-400">pts</span></h3>
         </div>
         <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
             <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Gross Debit Limit</p>
             <h3 className="text-2xl font-bold text-gray-800 dark:text-white/90 mt-2">1,000,000 <span className="text-sm font-normal text-gray-400">pts</span></h3>
         </div>
         <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
             <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Pending Queue</p>
             <h3 className="text-2xl font-bold text-warning-500 mt-2">42 <span className="text-sm font-normal text-gray-400">requests</span></h3>
         </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="p-5 border-b border-gray-100 dark:border-gray-800 flex sm:items-center justify-between flex-col sm:flex-row gap-4">
          <div className="relative w-full max-w-sm">
            <input
              type="text"
              placeholder="Search TXHash or Entity..."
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
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider pl-5">TXID / Hash</TableCell>
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider">Entity</TableCell>
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider">Accounting</TableCell>
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider">Amount</TableCell>
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider">Date</TableCell>
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider text-right pr-5">Receipt</TableCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions
                .filter(tx => tx.txHash.toLowerCase().includes(searchTerm.toLowerCase()) || tx.entity.toLowerCase().includes(searchTerm.toLowerCase()))
                .map((tx) => (
                <TableRow key={tx.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition">
                  <TableCell className="py-4 pl-5">
                    <div className="text-sm font-mono font-medium text-brand-600 dark:text-brand-400">{tx.txHash}</div>
                  </TableCell>
                  <TableCell className="py-4">
                     <span className="text-sm font-semibold text-gray-800 dark:text-gray-100">{tx.entity}</span>
                     <span className="ml-2 text-xs font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full dark:bg-gray-800">
                        {tx.role}
                     </span>
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="flex items-center gap-2">
                       {tx.entry === "CREDIT" ? (
                         <div className="p-1 rounded-full bg-success-50 text-success-600 dark:bg-success-500/10 dark:text-success-400">
                            <ArrowUpIcon className="w-4 h-4" />
                         </div>
                       ) : (
                         <div className="p-1 rounded-full bg-error-50 text-error-600 dark:bg-error-500/10 dark:text-error-400">
                            <ArrowDownIcon className="w-4 h-4" />
                         </div>
                       )}
                       <div>
                          <p className="text-xs font-bold text-gray-700 dark:text-gray-300">{tx.entry}</p>
                          <p className="text-[11px] text-gray-500 uppercase">{tx.category}</p>
                       </div>
                    </div>
                  </TableCell>
                  <TableCell className="py-4">
                    <span className={`text-sm font-bold ${tx.entry === 'CREDIT' ? 'text-success-500' : 'text-error-500'}`}>
                       {tx.entry === 'CREDIT' ? '+' : '-'}{tx.amount.toLocaleString()} <span className="text-xs font-medium opacity-70">pts</span>
                    </span>
                  </TableCell>
                  <TableCell className="py-4 text-sm text-gray-500 dark:text-gray-400">
                    {tx.date}
                  </TableCell>
                  <TableCell className="py-4 text-right pr-5">
                     <button className="text-brand-500 hover:text-brand-600 transition text-sm font-medium hover:underline">
                        View
                     </button>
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
