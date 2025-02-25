"use client";

import React from "react";
import { Pie, PieChart } from "recharts";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
const chartData = [
  { label: "Room Revenue", value: 30, fill: "#000000" },
  { label: "FnB Revenue", value: 25, fill: "#212121" },
  { label: "Spa Revenue", value: 20, fill: "#3D3D3D" },
  { label: "Attraction Revenue", value: 10, fill: "#686868" },
  { label: "Transport Services", value: 10, fill: "#ABABAB" },
  { label: "Other Income", value: 5, fill: "#DDDDDD" },
];
const chartConfig = {
  value: {
    label: "Value",
  },
} satisfies ChartConfig;

export const OurContributions = () => {
  return (
    <section
      id="contributions"
      className="w-full max-w-7xl mx-auto p-4 scroll-m-20"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <h2 className="text-4xl md:text-6xl">
          Our
          <span className="italic font-[family-name:var(--font-playfair-display)]">
            Contributions
          </span>
        </h2>
        <p className="w-full lg:max-w-md">
          JAM ASIA PROPERTI managing revenue source and maintain Operating
          Expenses align with GOP % according to ROI, ROA, and ROE
        </p>
      </div>
      <div className="grid md:grid-cols-2 items-center">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square h-[300px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="label"
              innerRadius={60}
            />
          </PieChart>
        </ChartContainer>
        <div className="grid grid-cols-2 gap-4">
          {chartData.map((item, i) => (
            <div key={i} className="flex gap-2">
              <div
                style={{ backgroundColor: item.fill }}
                className="size-2 rounded-full"
              ></div>
              <div className="-mt-2">
                <p className="font-medium text-muted-foreground">
                  {item.label}
                </p>
                <p className="font-bold">{item.value}%</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
