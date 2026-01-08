import { Card } from "antd";
import {
  LineChartOutlined,
  ShoppingOutlined,
  TagOutlined,
  BankOutlined,
} from "@ant-design/icons";

const stats = [
  {
    title: "Total Sales",
    value: "$155,079.78",
    icon: <LineChartOutlined className="text-white text-xl" />,
  },
  {
    title: "Total Expenses",
    value: "$32",
    icon: <ShoppingOutlined className="text-white text-xl" />,
  },
  {
    title: "Payment Sent",
    value: "$25,590.85",
    icon: <TagOutlined className="text-white text-xl" />,
  },
  {
    title: "Payment Received",
    value: "$78,067.03",
    icon: <BankOutlined className="text-white text-xl" />,
  },
];

export default function StatsCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((item, index) => (
        <Card
          key={index}
          className="rounded-xl shadow-sm border border-gray-100"
        //   bodyStyle={{ padding: "20px" }}
        >
          <div className="flex items-center gap-4">
            {/* Icon Box */}
            <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-[#6366F1]">
              {item.icon}
            </div>

            {/* Text */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                {item.value}
              </h2>
              <p className="text-sm text-gray-500 mt-1">{item.title}</p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
