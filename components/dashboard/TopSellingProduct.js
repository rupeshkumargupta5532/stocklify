"use client";

import { Card } from "antd";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "SAMSUNG Smart TV with Alexa", value: 60 },
  { name: "Sony 75 Inch TV", value: 20 },
  { name: "Sony Bravia 4K Ultra HD TV", value: 10 },
  { name: "Apple iMac", value: 5 },
  { name: "Acer Aspire Desktop", value: 5 },
];

const COLORS = ["#22C55E", "#6366F1", "#FB923C", "#FACC15", "#FB7185"];

export default function TopSellingProduct() {
  return (
    <Card className="rounded-lg h-full">
      <h3 className="font-semibold mb-4">Top Selling Product</h3>

      <ResponsiveContainer width="100%" height={400}>
        <PieChart>
          <Pie
            data={data}
            innerRadius={70}
            outerRadius={100}
            dataKey="value"
            paddingAngle={2}
            wrapperStyle={{
              marginTop: 20,
            }}
          >
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index]} />
            ))}
          </Pie>

          {/* ✅ Hover tooltip */}
          <Tooltip formatter={(value) => `${value}%`} />

          {/* ✅ Legend below chart */}
          <Legend
            layout="vertical"
            align="center"
            verticalAlign="bottom"
            iconType="rect"
            wrapperStyle={{
              paddingTop: 40,
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
}
