import { Card, Avatar } from "antd";
import { UserOutlined } from "@ant-design/icons";

const customers = [
  {
    name: "Dr. Tad Kutch Jr.",
    amount: "$66,787.08",
    sales: 2,
  },
  {
    name: "Prof. Roxanne Heller",
    amount: "$40,034.20",
    sales: 2,
  },
  {
    name: "Juana Mann",
    amount: "$16,634.40",
    sales: 3,
  },
  {
    name: "Hector Hartmann",
    amount: "$9,191",
    sales: 2,
  },
  {
    name: "Helmer O'Connell",
    amount: "$3,653",
    sales: 1,
  },
];

export default function TopCustomers() {
  return (
    <Card
      className="rounded-lg"
      title={
        <div className="flex justify-between items-center">
          <span className="font-semibold">Top Customers</span>
          <span className="text-blue-600 cursor-pointer text-sm">
            View All »
          </span>
        </div>
      }
    >
      <div className="space-y-4">
        {customers.map((c, i) => (
          <div key={i} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar icon={<UserOutlined />} />
              <div>
                <p className="font-medium">{c.name}</p>
                <p className="text-xs text-gray-500">Total Sales : {c.sales}</p>
              </div>
            </div>

            <p className="font-semibold">{c.amount}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
