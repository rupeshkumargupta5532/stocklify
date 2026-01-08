"use client";

import { Card } from "antd";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { date: "2025-12-27", received: 60000, sent: 0 },
  { date: "2025-12-31", received: 2000, sent: 20000 },
  { date: "2026-01-02", received: 1000, sent: 2000 },
];

export default function PaymentsChart() {
  return (
    <Card className="rounded-lg">
      <div className="flex justify-between mb-4">
        <h3 className="font-semibold">Payments</h3>
        <span className="text-blue-600 cursor-pointer">View All</span>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="sent" stroke="#22C55E" />
          <Line type="monotone" dataKey="received" stroke="#FACC15" />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}
