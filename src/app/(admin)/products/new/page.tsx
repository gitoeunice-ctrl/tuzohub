"use client";

import React from "react";
import Link from "next/link";
import Label from "@/components/form/Label";
import Input from "@/components/form/input/InputField";

export default function NewProduct() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link
            href="/products"
            className="p-2 rounded-full border border-gray-200 text-gray-500 hover:bg-gray-100 dark:border-gray-800 dark:hover:bg-gray-800 transition"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </Link>
          <div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white/90">
              Register New Product SKU
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Define a new product and its default loyalty emission rules.
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03] shadow-theme-sm">
        <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
          
          {/* General Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-3 mb-5">
              1. Product Identification
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label>Product SKU / Material Code</Label>
                <Input 
                  type="text" 
                  placeholder="e.g. TZ-50KG-CEM"
                  className="font-mono"
                />
              </div>

              <div>
                <Label>Product Commercial Name</Label>
                <Input 
                  type="text" 
                  placeholder="e.g. Premium High-Strength Cement"
                />
              </div>

              <div>
                <Label>Category</Label>
                <Input 
                  type="text" 
                  placeholder="e.g. Construction Materials"
                />
              </div>

              <div>
                <Label>Unit of Measure (UoM)</Label>
                <Input 
                  type="text" 
                  placeholder="e.g. 50KG Bag, 20L Bucket"
                />
              </div>
            </div>
          </div>

          {/* Loyalty Mechanics */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-3 mb-5">
              2. Loyalty Mechanics
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label>Points per Unit (Base Emission)</Label>
                <div className="relative">
                  <Input 
                    type="number" 
                    placeholder="150"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 text-xs font-bold">PTS</span>
                </div>
              </div>

              <div>
                <Label>Market Price (Optional)</Label>
                <div className="relative">
                   <Input 
                    type="number" 
                    placeholder="2500"
                   />
                   <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 text-xs font-bold">KSH</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-6 border-t border-gray-100 dark:border-gray-800">
            <Link 
              href="/products"
              className="px-5 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg dark:text-gray-300 dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
            >
              Cancel
            </Link>
            <button 
              type="submit"
              className="px-5 py-2.5 text-sm font-medium text-white bg-brand-500 rounded-lg hover:bg-brand-600 shadow-theme-xs transition"
            >
              Save Product SKU
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
