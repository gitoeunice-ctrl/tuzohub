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

interface CampaignItem {
  id: string;
  name: string;
  sponsor: string;
  budget: number;
  utilization: number;
  status: "Draft" | "Active" | "Completed";
}

export default function CampaignsList() {
  const [searchTerm, setSearchTerm] = useState("");

  const activeCampaigns: CampaignItem[] = [
    { id: "c-101", name: "Summer Rewards 2026", sponsor: "TuzoHub Direct", budget: 500000, utilization: 84, status: "Active" },
    { id: "c-102", name: "Q3 Dealer Bonus", sponsor: "Premium Dist. Corp", budget: 150000, utilization: 20, status: "Active" },
    { id: "c-103", name: "Holiday Mega Promo", sponsor: "Retail Alliance", budget: 1000000, utilization: 0, status: "Draft" },
    { id: "c-104", name: "Spring Starter Promo", sponsor: "TuzoHub Direct", budget: 200000, utilization: 100, status: "Completed" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active": return "success";
      case "Draft": return "warning";
      case "Completed": return "dark";
      default: return "light";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white/90">
            Campaign Management
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Deploy and manage point-earning rules and budgets.
          </p>
        </div>
        
        <Link
          href="/campaigns/new"
          className="px-5 py-2.5 text-sm font-medium text-white bg-brand-500 rounded-lg shadow-theme-xs hover:bg-brand-600 transition flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
          </svg>
          New Campaign
        </Link>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="mb-5 flex sm:items-center justify-between flex-col sm:flex-row gap-4">
          <div className="relative w-full max-w-sm">
            <input
              type="text"
              placeholder="Search campaigns..."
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
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider">Campaign Name</TableCell>
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider">Sponsor / Funder</TableCell>
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider">Status</TableCell>
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider">Max Points Budget</TableCell>
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider">Utilization</TableCell>
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider text-right">Actions</TableCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {activeCampaigns
                .filter(camp => camp.name.toLowerCase().includes(searchTerm.toLowerCase()))
                .map((camp) => (
                <TableRow key={camp.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition">
                  <TableCell className="py-4 text-sm font-semibold text-gray-800 dark:text-white/90">
                    <Link href={`/campaigns/${camp.id}`} className="hover:text-brand-500 transition">
                      {camp.name}
                    </Link>
                  </TableCell>
                  <TableCell className="py-4 text-sm text-gray-500 dark:text-gray-400">{camp.sponsor}</TableCell>
                  <TableCell className="py-4">
                    <Badge color={getStatusColor(camp.status)} size="sm">
                      {camp.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="py-4 text-sm font-medium text-gray-800 dark:text-gray-200">
                    {camp.budget.toLocaleString()} pts
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-full h-2 bg-gray-100 rounded-full dark:bg-gray-800">
                        <div 
                           className={`h-full rounded-full ${camp.utilization === 100 ? 'bg-success-500' : 'bg-brand-500'}`}
                           style={{ width: `${camp.utilization}%` }}
                        ></div>
                      </div>
                      <span className="text-xs font-medium text-gray-500 w-8">{camp.utilization}%</span>
                    </div>
                  </TableCell>
                  <TableCell className="py-4 text-right">
                    <Link
                      href={`/campaigns/${camp.id}`}
                      className="inline-flex items-center justify-center p-2 text-brand-500 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition dark:hover:bg-brand-500/10"
                      title="Manage Configurations"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
                      </svg>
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
