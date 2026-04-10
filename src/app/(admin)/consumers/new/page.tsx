"use client";

import React, { useState } from "react";
import Link from "next/link";

import Select from "@/components/form/Select";
import DatePicker from "@/components/form/date-picker";
import Label from "@/components/form/Label";
import Input from "@/components/form/input/InputField";
import { ChevronDownIcon } from "@/icons";

export default function NewConsumer() {
  const [tier, setTier] = useState("Bronze");

  const tierOptions = [
    { value: "Bronze", label: "Bronze - Default" },
    { value: "Silver", label: "Silver - Elevated" },
    { value: "Gold", label: "Gold - VIP" },
    { value: "Platinum", label: "Platinum - Elite" },
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-800 dark:text-white/90">
            Add New Consumer
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Register a new participant into the loyalty system
          </p>
        </div>
        
        <Link
          href="/consumers"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Back to List
        </Link>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03] shadow-theme-sm">
        <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
          
          {/* Profile Section */}
          <div>
            <h3 className="text-base font-semibold text-gray-800 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-3 mb-5">
              Consumer Profile
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label>First Name</Label>
                <Input 
                  type="text" 
                  placeholder="e.g. Jane"
                />
              </div>

              <div>
                <Label>Last Name</Label>
                <Input 
                  type="text" 
                  placeholder="e.g. Doe"
                />
              </div>

              <div>
                <Label>Phone Number</Label>
                <Input 
                  type="tel" 
                  placeholder="+254 XXX XXX XXX"
                />
              </div>

              <div>
                <Label>Email Address (Optional)</Label>
                <Input 
                  type="email" 
                  placeholder="jane.doe@example.com"
                />
              </div>

              <div>
                <DatePicker 
                  id="dateOfBirth"
                  label="Date of Birth"
                  placeholder="Select Birth Date..."
                  mode="single"
                />
              </div>
            </div>
          </div>

          {/* Loyalty Assignment */}
          <div>
            <h3 className="text-base font-semibold text-gray-800 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-3 mb-5">
              Program Assignment
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label>Default Loyalty Tier</Label>
                <div className="relative">
                  <Select 
                    options={tierOptions}
                    placeholder="Select Tier"
                    onChange={(val) => setTier(val)}
                  />
                  <span className="absolute text-gray-500 -translate-y-1/2 pointer-events-none right-3 top-1/2 dark:text-gray-400">
                    <ChevronDownIcon/>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-6 border-t border-gray-100 dark:border-gray-800">
            <Link 
              href="/consumers"
              className="px-5 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg dark:text-gray-300 dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
            >
              Cancel
            </Link>
            <button 
              type="submit"
              className="px-5 py-2.5 text-sm font-medium text-white bg-brand-500 rounded-lg hover:bg-brand-600 shadow-theme-xs transition"
            >
              Register Consumer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
