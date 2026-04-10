"use client";

import React from "react";
import ComponentCard from "@/components/common/ComponentCard";
import { GroupIcon, BoxCubeIcon, PieChartIcon, TableIcon } from "@/icons";

export default function PlatformDashboard() {
  const stats = [
    { label: "Total Tenants", value: "42", icon: <GroupIcon />, color: "brand" },
    { label: "Active Subscriptions", value: "38", icon: <PieChartIcon />, color: "success" },
    { label: "Avg. Monthly Revenue", value: "KSH 1.2M", icon: <TableIcon />, color: "warning" },
    { label: "System Uptime", value: "99.98%", icon: <BoxCubeIcon />, color: "info" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white/90">
            SaaS Platform Analytics
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Global health monitor for all legacy and new loyalty tenants.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
         {stats.map((stat, idx) => (
            <div key={idx} className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03] shadow-theme-xs">
               <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl bg-${stat.color === 'brand' ? 'brand-500' : stat.color + '-500'}/10 text-${stat.color === 'brand' ? 'brand-500' : stat.color + '-500'}`}>
                     {stat.icon}
                  </div>
                  <div>
                     <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
                     <p className="text-2xl font-black text-gray-800 dark:text-white">{stat.value}</p>
                  </div>
               </div>
            </div>
         ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         <ComponentCard title="Recent Onboarding Requests">
            <div className="space-y-4">
               {[1, 2, 3].map(i => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900/50 transition">
                     <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center font-bold text-gray-500">T{i}</div>
                        <div>
                           <p className="text-sm font-bold text-gray-800 dark:text-gray-100">Tenant #{100+i} Ltd</p>
                           <p className="text-xs text-gray-500">Requested 2 hours ago • Silver Plan</p>
                        </div>
                     </div>
                     <button className="text-xs font-bold text-brand-500 hover:underline">Review App</button>
                  </div>
               ))}
            </div>
         </ComponentCard>

         <ComponentCard title="Platform Revenue Trend">
            <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-100 dark:border-gray-800 rounded-xl">
               <p className="text-sm text-gray-400 italic">Chart: Monthly Recurring Revenue (Simulation)</p>
            </div>
         </ComponentCard>
      </div>
    </div>
  );
}
