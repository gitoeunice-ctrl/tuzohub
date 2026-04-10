"use client";
import React from "react";
import dynamic from "next/dynamic";
import { ApexOptions } from "apexcharts";

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

export default function TenantWalletEconomy() {
  const options: ApexOptions = {
    chart: {
      type: "donut",
      fontFamily: "Satoshi, sans-serif",
    },
    colors: ["#217a99", "#57a8c7", "#f2f7f9"],
    labels: ["Held in Wallets", "Pending Settlement", "Unclaimed Supply"],
    legend: {
      show: true,
      position: "bottom",
    },
    plotOptions: {
      pie: {
        donut: {
          size: "70%",
          labels: {
            show: true,
            name: {
              show: true,
              fontSize: "14px",
            },
            value: {
              show: true,
              fontSize: "24px",
              fontWeight: 700,
              formatter: (val) => `${Number(val).toLocaleString()}`,
            },
            total: {
              show: true,
              showAlways: true,
              label: "Max Supply",
              fontSize: "14px",
              fontWeight: 500,
              formatter: function (w) {
                return "1,000,000"; // Mock max supply
              },
            },
          },
        },
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: false,
    },
  };

  const series = [450500, 150000, 399500];

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6 w-full h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
          Point Economy
        </h3>
      </div>
      
      <div className="flex-1 flex items-center justify-center">
        <ReactApexChart options={options} series={series} type="donut" height={280} />
      </div>
    </div>
  );
}
