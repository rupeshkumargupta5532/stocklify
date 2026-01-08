
"use client";

import { Card } from "antd";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const data = [
  { date: "2026-01-02", purchases: 2888.82, sales: 16500 },
  { date: "2026-01-03", purchases: 15000, sales: 8300 },
  { date: "2026-01-04", purchases: 2000, sales: 2300 },
  { date: "2026-01-05", purchases: 6300, sales: 4000 },
  { date: "2026-01-06", purchases: 0, sales: 600 },
];

export default function SalesPurchaseChart() {
  return (
    <Card className="rounded-lg">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-base">Sales & Purchases</h3>
        <span className="text-blue-600 cursor-pointer flex items-center gap-1">
          View All
          <span className="text-lg">»</span>
        </span>
      </div>

      <ResponsiveContainer width="100%" height={360}>
        <BarChart data={data} barGap={12}>
          {/* ✅ Grid background */}
          <CartesianGrid
            stroke="#E5E7EB"
            strokeDasharray="0"
            vertical={true}
          />

          {/* X Axis */}
          <XAxis
            dataKey="date"
            tick={{ fontSize: 12, fill: "#6B7280" }}
            axisLine={{ stroke: "#D1D5DB" }}
          />

          {/* Y Axis with 2000 difference till 18000 */}
          <YAxis
            domain={[0, 18000]}
            ticks={[
              0, 2000, 4000, 6000, 8000,
              10000, 12000, 14000, 16000, 18000,
            ]}
            tick={{ fontSize: 12, fill: "#6B7280" }}
            axisLine={{ stroke: "#D1D5DB" }}
          />

          {/* ✅ Hover tooltip */}
          <Tooltip
            cursor={{ fill: "rgba(0,0,0,0.04)" }}
            // formatter={(value, name) => [
            //   value.toLocaleString(),
            //   name === "purchases" ? "Purchases" : "Sales",
            // ]}
            labelStyle={{ fontWeight: 600 }}
          />

          {/* ✅ Bottom color annotation */}
          <Legend
            verticalAlign="bottom"
            align="center"
            iconType="rect"
            wrapperStyle={{ paddingTop: 16 }}
          />

          {/* Purchases */}
          <Bar
            dataKey="purchases"
            name="Purchases"
            fill="#22C55E"
            radius={[6, 6, 0, 0]}
            maxBarSize={48}
          />

          {/* Sales */}
          <Bar
            dataKey="sales"
            name="Sales"
            fill="#FACC15"
            radius={[6, 6, 0, 0]}
            maxBarSize={48}
          />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
