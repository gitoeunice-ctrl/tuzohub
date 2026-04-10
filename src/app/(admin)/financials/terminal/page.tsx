"use client";

import React, { useState } from "react";
import Link from "next/link";
import Badge from "@/components/ui/badge/Badge";
import Label from "@/components/form/Label";
import Input from "@/components/form/input/InputField";
import { ArrowDownIcon, ArrowUpIcon, GroupIcon } from "@/icons";

export default function BankingTerminal() {
  const [operationType, setOperationType] = useState<"BANKING" | "REDEMPTION">("BANKING");
  const [searchMember, setSearchMember] = useState("");
  const [selectedMember, setSelectedMember] = useState<any>(null);

  const mockMembers = [
    { id: "c-101", name: "John Doe", phone: "+254 711 223 344", balance: 1450, tier: "Gold" },
    { id: "c-102", name: "Sarah Smith", phone: "+254 722 556 677", balance: 800, tier: "Silver" },
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white/90">
            Administrative Banking Terminal
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Perform manual wallet operations on behalf of loyalty participants.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Step 1: Member Selection */}
        <div className="lg:col-span-1 space-y-6">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">1. Member Lookup</h3>
            <div className="relative mb-4">
              <Input 
                placeholder="Search Phone or Name..."
                value={searchMember}
                onChange={(e) => setSearchMember(e.target.value)}
                className="pl-10"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              </span>
            </div>

            <div className="space-y-2">
              {mockMembers
                .filter(m => m.name.toLowerCase().includes(searchMember.toLowerCase()) || m.phone.includes(searchMember))
                .map(member => (
                  <button
                    key={member.id}
                    onClick={() => setSelectedMember(member)}
                    className={`w-full p-3 rounded-xl border text-left transition-all ${selectedMember?.id === member.id ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-500/10' : 'border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50'}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-full bg-gray-100 dark:bg-gray-800">
                        <GroupIcon className="w-4 h-4 text-gray-500"/>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-800 dark:text-gray-200">{member.name}</p>
                        <p className="text-xs text-gray-500">{member.phone}</p>
                      </div>
                    </div>
                  </button>
                ))
              }
            </div>
          </div>

          {selectedMember && (
            <div className="rounded-2xl border border-gray-200 bg-brand-500 p-5 text-white shadow-lg shadow-brand-500/20">
               <p className="text-xs font-bold uppercase opacity-80 mb-1">Active Wallet Balance</p>
               <h4 className="text-3xl font-black">{selectedMember.balance.toLocaleString()} <span className="text-lg font-normal opacity-70">PTS</span></h4>
               <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs bg-white/20 px-2 py-1 rounded-full uppercase font-bold">{selectedMember.tier} Tier</span>
                  <Link href={`/consumers/${selectedMember.id}`} className="text-xs underline hover:opacity-80 transition">View History</Link>
               </div>
            </div>
          )}
        </div>

        {/* Step 2: Operation Terminal */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03] shadow-theme-sm">
             <div className="flex p-1 bg-gray-100 dark:bg-gray-900 rounded-xl mb-8">
                <button 
                  onClick={() => setOperationType("BANKING")}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all ${operationType === 'BANKING' ? 'bg-white dark:bg-gray-800 text-success-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                >
                   <ArrowUpIcon className="w-5 h-5"/> Banking Mode (Credit)
                </button>
                <button 
                  onClick={() => setOperationType("REDEMPTION")}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all ${operationType === 'REDEMPTION' ? 'bg-white dark:bg-gray-800 text-error-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                >
                   <ArrowDownIcon className="w-5 h-5"/> Redemption Mode (Debit)
                </button>
             </div>

             <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="col-span-2 md:col-span-1">
                      <Label>Transaction Points</Label>
                      <div className="relative">
                        <Input 
                          type="number" 
                          placeholder={operationType === 'BANKING' ? "e.g. 500" : "e.g. 1000"}
                          error={operationType === 'REDEMPTION'}
                          success={operationType === 'BANKING'}
                          className="text-lg font-black"
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-gray-400">PTS</span>
                      </div>
                   </div>

                   <div className="col-span-2 md:col-span-1">
                      <Label>Reference / Reason</Label>
                      <Input 
                        type="text" 
                        placeholder={operationType === 'BANKING' ? "e.g. Points adjustment" : "e.g. Voucher redemption"}
                      />
                   </div>

                   <div className="col-span-2">
                      <Label>Internal Audit Memo (Optional)</Label>
                      <textarea 
                        rows={3}
                        placeholder="Detailed notes for the audit trail..."
                        className="w-full rounded-xl border border-gray-300 bg-transparent px-4 py-3 text-sm text-gray-800 focus:border-brand-300 focus:outline-none focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:focus:border-brand-800"
                      ></textarea>
                   </div>
                </div>

                <div className="pt-6">
                   <button 
                     disabled={!selectedMember}
                     className={`w-full py-4 rounded-xl text-lg font-black text-white shadow-xl transition-all active:scale-95 disabled:opacity-50 disabled:grayscale ${operationType === 'BANKING' ? 'bg-success-600 hover:bg-success-700 shadow-success-600/20' : 'bg-error-600 hover:bg-error-700 shadow-error-600/20'}`}
                   >
                     {operationType === 'BANKING' ? 'Authorize Points Credit' : 'Authorize Points Redemption'}
                   </button>
                   {!selectedMember && <p className="text-center text-xs text-error-500 font-bold mt-3 uppercase tracking-tighter">Please select a member first</p>}
                </div>
             </form>
          </div>

          <div className="rounded-2xl border-2 border-dashed border-gray-100 dark:border-gray-800 p-8 flex flex-col items-center justify-center text-center opacity-60">
             <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-full mb-4">
                <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
             </div>
             <p className="text-sm font-medium text-gray-500 italic max-w-xs">Your manual terminal operations are logged in the global audit history for governance.</p>
          </div>
        </div>

      </div>
    </div>
  );
}
