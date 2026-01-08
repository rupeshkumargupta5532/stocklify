import { Card, Table, Tag } from "antd";

const columns = [
  {
    title: "Product",
    dataIndex: "product",
  },
  {
    title: "Quantity",
    dataIndex: "quantity",
  },
  {
    title: "Quantity Alert",
    dataIndex: "alert",
  },
];

const data = [
  {
    key: 1,
    product: "ZINUS Sofa",
    quantity: "17 pc",
    alert: <Tag color="red">25 pc</Tag>,
  },
  {
    key: 2,
    product: "Tostitos Rounds Salsa Cups Nacho",
    quantity: "23 pc",
    alert: <Tag color="red">50 pc</Tag>,
  },
  {
    key: 3,
    product: "Peet's Coffee",
    quantity: "16 pc",
    alert: <Tag color="red">20 pc</Tag>,
  },
  {
    key: 4,
    product: "Welch's Fruit Snacks, Mixed Fruit",
    quantity: "-9 pc",
    alert: <Tag color="red">20 pc</Tag>,
  },
  {
    key: 5,
    product: "Reebok Men's Workout Plus Sneaker",
    quantity: "5 pc",
    alert: <Tag color="red">40 pc</Tag>,
  },
];

export default function StockAlert() {
  return (
    <Card
      className="rounded-lg"
      title={
        <div className="flex justify-between items-center">
          <span className="font-semibold">Stock Alert</span>
          <span className="text-blue-600 cursor-pointer text-sm">
            View All »
          </span>
        </div>
      }
    >
      <Table
        columns={columns}
        dataSource={data}
        pagination={false}
        size="middle"
      />
    </Card>
  );
}
