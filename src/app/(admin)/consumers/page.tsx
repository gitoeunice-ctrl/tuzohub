"use client";

import React from "react";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Badge from "@/components/ui/badge/Badge";

// Mock Data matches the Loyalty schema requirements
interface Consumer {
  id: string;
  name: string;
  phone: string;
  tier: string;
  totalPoints: number;
  status: "Active" | "Suspended" | "Pending";
}

const mockConsumers: Consumer[] = [
  {
    id: "uuid-101",
    name: "Alex Johnson",
    phone: "+254 712 345 678",
    tier: "Gold",
    totalPoints: 24500,
    status: "Active",
  },
  {
    id: "uuid-102",
    name: "Maria Garcia",
    phone: "+254 722 987 654",
    tier: "Platinum",
    totalPoints: 120000,
    status: "Active",
  },
  {
    id: "uuid-103",
    name: "John Doe",
    phone: "+254 755 111 222",
    tier: "Silver",
    totalPoints: 1500,
    status: "Suspended",
  },
  {
    id: "uuid-104",
    name: "Dennis Smith",
    phone: "+254 733 444 555",
    tier: "Bronze",
    totalPoints: 50,
    status: "Pending",
  },
];

export default function ConsumersList() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-800 dark:text-white/90">
            Consumers
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Manage your loyalty program participants
          </p>
        </div>
        
        <Link
          href="/consumers/new"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-500 px-5 py-2.5 text-center text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Add Consumer
        </Link>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <input 
            type="text" 
            placeholder="Search by name or phone..." 
            className="w-full md:w-80 rounded-lg border border-gray-200 bg-transparent px-4 py-2 text-sm text-gray-800 focus:border-brand-300 focus:outline-none focus:ring-1 focus:ring-brand-500/10 dark:border-gray-800 dark:text-white/90"
          />
          <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-50 border border-gray-200 rounded-lg dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition">
            Filter
          </button>
        </div>

        <div className="max-w-full overflow-x-auto">
          <Table>
            <TableHeader className="border-gray-100 dark:border-gray-800 border-y">
              <TableRow>
                <TableCell isHeader className="py-3 font-semibold text-gray-500 text-start text-xs uppercase tracking-wider dark:text-gray-400">
                  Consumer
                </TableCell>
                <TableCell isHeader className="py-3 font-semibold text-gray-500 text-start text-xs uppercase tracking-wider dark:text-gray-400">
                  Loyalty Tier
                </TableCell>
                <TableCell isHeader className="py-3 font-semibold text-gray-500 text-end text-xs uppercase tracking-wider dark:text-gray-400">
                  Total Points
                </TableCell>
                <TableCell isHeader className="py-3 font-semibold text-gray-500 text-center text-xs uppercase tracking-wider dark:text-gray-400">
                  Status
                </TableCell>
                <TableCell isHeader className="py-3 font-semibold text-gray-500 text-end text-xs uppercase tracking-wider dark:text-gray-400">
                  Actions
                </TableCell>
              </TableRow>
            </TableHeader>

            <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
              {mockConsumers.map((consumer) => (
                <TableRow key={consumer.id} className="transition-colors hover:bg-gray-50 dark:hover:bg-white/[0.02]">
                  <TableCell className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center font-bold dark:bg-brand-500/20 dark:text-brand-400">
                        {consumer.name.charAt(0)}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-medium text-gray-800 text-sm dark:text-white/90">
                          {consumer.name}
                        </span>
                        <span className="text-gray-500 text-xs dark:text-gray-400">
                          {consumer.phone}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="py-4 text-gray-800 text-sm dark:text-gray-300">
                    <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300">
                      {consumer.tier}
                    </span>
                  </TableCell>
                  <TableCell className="py-4 text-gray-800 text-sm font-semibold text-end dark:text-gray-300">
                    {consumer.totalPoints.toLocaleString()}
                  </TableCell>
                  <TableCell className="py-4 text-center">
                    <Badge
                      size="sm"
                      color={
                        consumer.status === "Active"
                          ? "success"
                          : consumer.status === "Suspended"
                          ? "error"
                          : "warning"
                      }
                    >
                      {consumer.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="py-4 text-end">
                    <Link
                      href={`/consumers/${consumer.id}`}
                      className="text-brand-500 hover:text-brand-600 font-medium text-sm transition-colors"
                    >
                      View Details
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
