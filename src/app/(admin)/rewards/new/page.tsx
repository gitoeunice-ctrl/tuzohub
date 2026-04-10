"use client";

import React, { useState } from "react";
import Link from "next/link";
import Label from "@/components/form/Label";
import Input from "@/components/form/input/InputField";
import Select from "@/components/form/Select";
import { ChevronDownIcon } from "@/icons";

export default function NewReward() {
  const [category, setCategory] = useState("AIRTIME");

  const categoryOptions = [
    { value: "AIRTIME", label: "Mobile Airtime (Direct Credit)" },
    { value: "CASH", label: "Cash Transfer (Mobile Money)" },
    { value: "PHYSICAL", label: "Physical Goods (Shipment required)" },
    { value: "DISCOUNT", label: "Merchant Discount Voucher" },
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link
            href="/rewards"
            className="p-2 rounded-full border border-gray-200 text-gray-500 hover:bg-gray-100 dark:border-gray-800 dark:hover:bg-gray-800 transition"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </Link>
          <div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white/90">
              Create New Reward Item
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Define a new gift and set the points value for redemption.
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03] shadow-theme-sm">
        <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
          
          {/* Section 1: Basic Info */}
          <div>
            <h3 className="text-base font-semibold text-gray-800 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-3 mb-5 uppercase tracking-wide text-xs">
              1. Reward Foundation
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <Label>Reward Name (e.g. 500 KSH Airtime)</Label>
                <Input placeholder="Enter the customer-facing name..." />
              </div>

              <div>
                <Label>Reward Category / Fulfillment Type</Label>
                <div className="relative">
                   <Select 
                     options={categoryOptions}
                     onChange={(val) => setCategory(val)}
                     placeholder="Select Type..."
                   />
                   <span className="absolute text-gray-500 -translate-y-1/2 pointer-events-none right-3 top-1/2 dark:text-gray-400">
                    <ChevronDownIcon/>
                   </span>
                </div>
              </div>

               <div>
                <Label>Initial Stock Quantity</Label>
                <Input type="number" placeholder="e.g. 100" />
                <p className="text-[10px] text-gray-400 mt-1">Set to 99999 for digital/unlimited rewards.</p>
              </div>
            </div>
          </div>

          {/* Section 2: Economics */}
          <div>
            <h3 className="text-base font-semibold text-gray-800 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-3 mb-5 uppercase tracking-wide text-xs">
              2. Economic Mapping
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div>
                  <Label>Required Points for Redemption</Label>
                  <div className="relative">
                    <Input type="number" placeholder="e.g. 1000" />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-gray-400">PTS</span>
                  </div>
               </div>
               <div>
                  <Label>Commercial Value (Internal Reference)</Label>
                  <div className="relative">
                    <Input type="number" placeholder="500" />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-gray-400">KSH</span>
                  </div>
               </div>
            </div>
          </div>

          {/* Section 3: Visuals */}
          <div>
            <h3 className="text-base font-semibold text-gray-800 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-3 mb-5 uppercase tracking-wide text-xs">
              3. Visual Presentation
            </h3>
            <div className="rounded-xl border-2 border-dashed border-gray-100 dark:border-gray-800 p-12 flex flex-col items-center justify-center text-center group hover:border-brand-500 transition-colors">
               <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-full mb-4 group-hover:bg-brand-50 transition-colors">
                  <svg className="w-8 h-8 text-gray-400 group-hover:text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a1 1 0 011.414 0L15 21M17 9l4.586-4.586a1 1 0 011.414 0L24 12" /></svg>
               </div>
               <p className="text-sm font-bold text-gray-800 dark:text-gray-200">Upload Reward Thumbnail</p>
               <p className="text-xs text-gray-500 mt-1">Recommended size: 800x800px (PNG/JPG)</p>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-6 border-t border-gray-100 dark:border-gray-800">
            <Link 
              href="/rewards"
              className="px-6 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg dark:text-gray-300 dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
            >
              Cancel
            </Link>
            <button 
              type="submit"
              className="px-8 py-2.5 text-sm font-black text-white bg-brand-500 rounded-lg hover:bg-brand-600 shadow-xl shadow-brand-500/20 transition active:scale-95"
            >
              Save Reward Item
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
