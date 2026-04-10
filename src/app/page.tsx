import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-50 flex flex-col font-outfit selection:bg-brand-500 selection:text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 py-4 px-6 md:px-12 backdrop-blur-md bg-gray-950/70 border-b border-gray-800/50 flex justify-between items-center transition-all duration-300">
        <div className="flex items-center gap-2">
          {/* Logo Placeholder */}
          <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-brand-500 to-theme-purple-500 flex items-center justify-center font-bold text-white shadow-theme-md shadow-brand-500/20">
            T
          </div>
          <span className="text-xl font-bold tracking-tight text-white">TuzoHub</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/auth/login" className="text-sm font-medium text-gray-300 hover:text-white transition-colors duration-200">
            Sign In
          </Link>
          <Link href="/auth/register" className="px-5 py-2.5 text-sm font-medium rounded-full bg-brand-500 hover:bg-brand-400 text-white shadow-theme-md shadow-brand-500/30 transition-all duration-300 hover:scale-105">
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 pt-32 pb-20 relative overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-500/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-brand-200/10 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-brand-300 mb-8 backdrop-blur-sm text-sm font-medium animate-fade-in-up">
          <span className="flex h-2 w-2 rounded-full bg-brand-400 animate-pulse"></span>
          Next-Generation B2B2C Loyalty Infrastructure
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-100 to-gray-400 max-w-4xl mb-6">
          Reward Your Network, <br className="hidden md:block"/> Elevate Your <span className="text-brand-400">Brand.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed">
          The all-in-one platform to manage multi-tier loyalty campaigns, digital wallets, physical scratch cards, and vendor redemptions for your dealers, distributors, and consumers.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center">
          <Link href="/overview" className="w-full sm:w-auto px-8 py-3.5 text-base font-semibold rounded-full bg-white text-gray-950 hover:bg-brand-50 hover:text-brand-700 shadow-theme-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            Access System Overview
          </Link>
          <Link href="/auth/register" className="w-full sm:w-auto px-8 py-3.5 text-base font-semibold rounded-full bg-white/5 text-white border border-white/10 hover:bg-white/10 backdrop-blur-sm transition-all duration-300">
            Start free trial
          </Link>
        </div>

        {/* Dashboard Preview Image using a generated mockup */}
        <div className="mt-20 w-full max-w-6xl rounded-2xl border border-gray-800/60 bg-gray-900/50 p-2 shadow-2xl backdrop-blur-xl relative group">
           <div className="absolute inset-0 bg-gradient-to-b from-brand-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"></div>
           <div className="rounded-xl overflow-hidden border border-gray-800 relative bg-gray-950 aspect-video flex items-center justify-center">
              <span className="text-gray-500 text-sm font-medium flex flex-col items-center gap-2">
                <svg className="w-8 h-8 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Dashboard Preview
              </span>
           </div>
        </div>
      </main>
    </div>
  );
}
