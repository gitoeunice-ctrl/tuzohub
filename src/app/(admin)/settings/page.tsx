"use client";

import React from "react";
import ComponentCard from "@/components/common/ComponentCard";
import Label from "@/components/form/Label";
import Input from "@/components/form/input/InputField";
import Switch from "@/components/form/switch/Switch";

export default function SystemSettings() {
  const handleToggle = (key: string, checked: boolean) => {
    console.log(`Setting ${key} changed to:`, checked);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white/90">
          System Governance & Global Settings
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Configure global loyalty rules, security toggles, and platform identifiers.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        
        {/* Feature Toggles */}
        <ComponentCard title="Feature Governance">
          <div className="space-y-6">
             <div className="flex items-center justify-between p-4 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50/30 dark:bg-gray-900/30">
                <div>
                   <h4 className="text-sm font-bold text-gray-800 dark:text-gray-200">Enable Redemptions</h4>
                   <p className="text-xs text-gray-500">Allow consumers to exchange points for rewards.</p>
                </div>
                <Switch 
                  label=""
                  defaultChecked={true} 
                  onChange={(checked) => handleToggle('redemption_enabled', checked)}
                />
             </div>

             <div className="flex items-center justify-between p-4 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50/30 dark:bg-gray-900/30">
                <div>
                   <h4 className="text-sm font-bold text-gray-800 dark:text-gray-200">Manual Banking Terminal</h4>
                   <p className="text-xs text-gray-500">Allow administrators to perform credit/debit operations manually.</p>
                </div>
                <Switch 
                  label=""
                  defaultChecked={true} 
                  onChange={(checked) => handleToggle('manual_banking_enabled', checked)}
                />
             </div>

             <div className="flex items-center justify-between p-4 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50/30 dark:bg-gray-900/30">
                <div>
                   <h4 className="text-sm font-bold text-gray-800 dark:text-gray-200">Public Participant Registration</h4>
                   <p className="text-xs text-gray-500">Allow new consumers to self-register via the mobile portal.</p>
                </div>
                <Switch 
                  label=""
                  defaultChecked={false} 
                  onChange={(checked) => handleToggle('self_reg_enabled', checked)}
                />
             </div>
          </div>
        </ComponentCard>

        {/* Global Identifiers */}
        <ComponentCard title="Platform Identity">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                 <Label>Platform Brand Name</Label>
                 <Input defaultValue="TuzoHub Loyalty" />
              </div>
              <div>
                 <Label>Support Contact Email</Label>
                 <Input defaultValue="support@tuzohub.com" />
              </div>
              <div>
                 <Label>Default Point Expiry (Months)</Label>
                 <Input type="number" defaultValue="12" />
                 <p className="text-[10px] text-gray-400 mt-1 uppercase font-bold tracking-widest">Points expire if unused after this period.</p>
              </div>
              <div>
                 <Label>Global Currency Code</Label>
                 <Input defaultValue="KSH" />
              </div>
           </div>
        </ComponentCard>

        {/* Persistence */}
        <div className="flex justify-end gap-3 pt-4">
           <button className="px-6 py-2.5 text-sm font-bold text-white bg-brand-500 rounded-lg hover:bg-brand-600 shadow-lg shadow-brand-500/20 transition active:scale-95">
              Update Global Configuration
           </button>
        </div>

      </div>
    </div>
  );
}
