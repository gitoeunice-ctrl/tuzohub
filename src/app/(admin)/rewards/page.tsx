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

interface RewardItem {
  id: string;
  name: string;
  category: "AIRTIME" | "CASH" | "PHYSICAL" | "DISCOUNT";
  requiredPoints: number;
  stock: number;
  status: "ACTIVE" | "INACTIVE" | "OUT_OF_STOCK";
}

export default function RewardCatalog() {
  const [searchTerm, setSearchTerm] = useState("");

  const rewards: RewardItem[] = [
    { id: "rd-001", name: "100 KSH Airtime (Safaricom)", category: "AIRTIME", requiredPoints: 1000, stock: 1000, status: "ACTIVE" },
    { id: "rd-002", name: "Premium Branded T-Shirt", category: "PHYSICAL", requiredPoints: 5000, stock: 50, status: "ACTIVE" },
    { id: "rd-003", name: "Modern Coffee Mug", category: "PHYSICAL", requiredPoints: 2500, stock: 0, status: "OUT_OF_STOCK" },
    { id: "rd-004", name: "500 KSH Cash Back", category: "CASH", requiredPoints: 5000, stock: 9999, status: "ACTIVE" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "ACTIVE": return "success";
      case "OUT_OF_STOCK": return "warning";
      case "INACTIVE": return "error";
      default: return "light";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white/90">
            Reward Catalog & Gifts
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Manage your consumer-facing reward items and point redemption costs.
          </p>
        </div>
        
        <Link
          href="/rewards/new"
          className="px-5 py-2.5 text-sm font-medium text-white bg-brand-500 rounded-lg shadow-theme-xs hover:bg-brand-600 transition flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
          </svg>
          Add New Reward
        </Link>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="mb-5 flex sm:items-center justify-between flex-col sm:flex-row gap-4">
          <div className="relative w-full max-w-sm">
            <input
              type="text"
              placeholder="Search rewards..."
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
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider">Reward Item</TableCell>
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider">Category</TableCell>
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider">Redemption Cost</TableCell>
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider">Stock Available</TableCell>
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider">Status</TableCell>
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider text-right pr-5">Actions</TableCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rewards
                .filter(r => r.name.toLowerCase().includes(searchTerm.toLowerCase()))
                .map((r) => (
                <TableRow key={r.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition">
                  <TableCell className="py-4">
                     <p className="text-sm font-bold text-gray-800 dark:text-gray-200">{r.name}</p>
                     <p className="text-xs text-gray-400 mt-0.5">#{r.id}</p>
                  </TableCell>
                  <TableCell className="py-4">
                     <Badge color="light" size="sm">{r.category}</Badge>
                  </TableCell>
                  <TableCell className="py-4 text-sm font-black text-brand-500">
                    {r.requiredPoints.toLocaleString()} <span className="text-xs font-normal opacity-70">PTS</span>
                  </TableCell>
                  <TableCell className="py-4">
                    <p className={`text-sm font-bold ${r.stock === 0 ? 'text-error-500' : 'text-gray-700 dark:text-gray-300'}`}>
                       {r.stock.toLocaleString()} units
                    </p>
                  </TableCell>
                  <TableCell className="py-4">
                    <Badge color={getStatusColor(r.status)} size="sm">
                      {r.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="py-4 text-right pr-5">
                    <button className="text-brand-500 hover:text-brand-600 transition text-sm font-bold">Edit</button>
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
