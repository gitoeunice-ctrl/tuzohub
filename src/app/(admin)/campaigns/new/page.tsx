"use client";

import React, { useState } from "react";
import Link from "next/link";
import Select from "@/components/form/Select";
import DatePicker from "@/components/form/date-picker";
import { ChevronDownIcon } from "@/icons";

export default function NewCampaign() {
  const [sponsor, setSponsor] = useState("");

  const sponsorOptions = [
    { value: "TuzoHub Direct", label: "TuzoHub Direct Fund" },
    { value: "Premium Dist. Corp", label: "Premium Dist. Corp" },
    { value: "Retail Alliance", label: "Retail Alliance" },
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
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
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white/90">
              Create New Campaign
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Configure budgets, sponsors, and point distribution limits.
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03]">
        <form className="space-y-8">
          
          {/* General Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90 border-b border-gray-100 dark:border-gray-800 pb-3 mb-5">
              1. General Information
            </h3>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Campaign Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Easter Mega Rewards"
                  className="w-full rounded-lg border border-gray-200 bg-transparent px-4 py-2.5 text-sm text-gray-800 focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-500/10 dark:border-gray-800 dark:text-white/90"
                />
              </div>

              <div className="space-y-2 sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Description / Objective
                </label>
                <textarea
                  placeholder="Briefly describe the goal..."
                  rows={3}
                  className="w-full rounded-lg border border-gray-200 bg-transparent px-4 py-2.5 text-sm text-gray-800 focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-500/10 dark:border-gray-800 dark:text-white/90"
                />
              </div>
            </div>
          </div>

          {/* Economics */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90 border-b border-gray-100 dark:border-gray-800 pb-3 mb-5">
              2. Economics & Sponsorship
            </h3>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Target Sponsor (Funding Source)
                </label>
                <div className="relative">
                  <Select 
                    options={sponsorOptions}
                    placeholder="Select Sponsor"
                    onChange={(val) => setSponsor(val)}
                  />
                  <span className="absolute text-gray-500 -translate-y-1/2 pointer-events-none right-3 top-1/2 dark:text-gray-400">
                    <ChevronDownIcon/>
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Maximum Points Budget
                </label>
                <div className="relative">
                  <input
                    type="number"
                    placeholder="100000"
                    className="w-full rounded-lg border border-gray-200 bg-transparent px-4 py-2.5 pl-10 text-sm text-gray-800 focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-500/10 dark:border-gray-800 dark:text-white/90"
                  />
                   <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
                    pts
                   </span>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90 border-b border-gray-100 dark:border-gray-800 pb-3 mb-5">
              3. Campaign Timeline
            </h3>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <DatePicker
                id="startDate"
                label="Campaign Start Date"
                placeholder="Select beginning target..."
              />

              <DatePicker
                id="endDate"
                label="Campaign End Date"
                placeholder="Select deadline..."
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-6 border-t border-gray-100 dark:border-gray-800">
            <Link
              href="/campaigns"
              className="px-5 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg shadow-theme-xs hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700 dark:hover:bg-gray-700 transition"
            >
              Cancel
            </Link>
            <Link
              href="/campaigns/new-id"
              className="px-5 py-2.5 text-sm font-medium text-white bg-brand-500 rounded-lg shadow-theme-xs hover:bg-brand-600 transition"
            >
              Save & Create Campaign
            </Link>
          </div>
          
        </form>
      </div>
    </div>
  );
}
