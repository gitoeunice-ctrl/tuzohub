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

interface ProductItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  pointsPerUnit: number;
  activeBatches: number;
  status: "Active" | "Inactive";
}

export default function ProductsList() {
  const [searchTerm, setSearchTerm] = useState("");

  const products: ProductItem[] = [
    { id: "p-101", sku: "TZ-50KG-CEM", name: "Premium Cement 50kg", category: "Construction", pointsPerUnit: 150, activeBatches: 12, status: "Active" },
    { id: "p-102", sku: "TZ-PAINT-20L", name: "WeatherGuard Paint 20L", category: "Finishing", pointsPerUnit: 300, activeBatches: 8, status: "Active" },
    { id: "p-103", sku: "TZ-ROOF-SHT", name: "Corrugated Iron Sheet 3M", category: "Roofing", pointsPerUnit: 50, activeBatches: 0, status: "Inactive" },
    { id: "p-104", sku: "TZ-STEEL-12M", name: "Rebar Steel 12M", category: "Construction", pointsPerUnit: 80, activeBatches: 34, status: "Active" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white/90">
            Product Master Data
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Global SKU registry and point emission configurations.
          </p>
        </div>
        
        <Link
          href="/products/new"
          className="px-5 py-2.5 text-sm font-medium text-white bg-brand-500 rounded-lg shadow-theme-xs hover:bg-brand-600 transition flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
          </svg>
          Add Product SKU
        </Link>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="mb-5 flex sm:items-center justify-between flex-col sm:flex-row gap-4">
          <div className="relative w-full max-w-sm">
            <input
              type="text"
              placeholder="Search by SKU or Name..."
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
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider">SKU</TableCell>
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider">Product Name</TableCell>
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider">Category</TableCell>
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider">Emission Value</TableCell>
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider">Inventory Hook</TableCell>
                <TableCell isHeader className="font-medium text-xs text-gray-500 uppercase tracking-wider text-right">Actions</TableCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products
                .filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.sku.toLowerCase().includes(searchTerm.toLowerCase()))
                .map((product) => (
                <TableRow key={product.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition">
                  <TableCell className="py-4 text-xs font-mono text-gray-500 dark:text-gray-400">
                    {product.sku}
                  </TableCell>
                  <TableCell className="py-4 text-sm font-medium text-gray-800 dark:text-white/90">
                    {product.name}
                  </TableCell>
                  <TableCell className="py-4">
                     <span className="text-xs font-medium text-gray-600 bg-gray-100 px-2.5 py-1 rounded-full dark:bg-gray-800 dark:text-gray-300">
                       {product.category}
                     </span>
                  </TableCell>
                  <TableCell className="py-4 text-sm font-semibold text-brand-600 dark:text-brand-400">
                    +{product.pointsPerUnit} <span className="text-xs font-normal text-gray-400">pts/unit</span>
                  </TableCell>
                  <TableCell className="py-4">
                    <Link href="/products/batches" className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 hover:bg-blue-100 transition dark:bg-blue-500/10 dark:text-blue-400">
                      <span className="text-xs font-bold">{product.activeBatches}</span>
                      <span className="text-xs font-medium">Active Batches</span>
                    </Link>
                  </TableCell>
                  <TableCell className="py-4 text-right">
                    <button
                      className="inline-flex items-center justify-center p-2 text-gray-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition dark:hover:bg-brand-500/10"
                      title="Edit Product"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" />
                      </svg>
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
