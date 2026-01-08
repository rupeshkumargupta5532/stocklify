"use client";

import { useState } from "react";
import { Card, Tabs, Table, Tag, Avatar, Button, Dropdown, Menu } from "antd";
import {
  PlusOutlined,
  MinusOutlined,
  MoreOutlined,
  UserOutlined,
} from "@ant-design/icons";
import InvoiceLink from "./InvoiceLink";
const { TabPane } = Tabs;

/* ---------------- MOCK DATA ---------------- */

const dataSource = [
  {
    key: "SALE-101",
    invoice: "SALE-101",
    date: "07-01-2026",
    customer: "Lonie Langworth",
    salesStatus: "Shipping",
    total: 10699,
    paid: 10699,
    due: 0,
    paymentStatus: "Paid",
    products: [
      {
        product: "Office Chair",
        image:
          "https://images.pexels.com/photos/32128847/pexels-photo-32128847.jpeg",
        qty: "9 pc",
        price: 21,
        discount: 0,
        tax: 0,
        subtotal: 189,
      },
      {
        product: "MacBook Pro",
        image:
          "https://images.pexels.com/photos/35355723/pexels-photo-35355723.jpeg",
        qty: "5 pc",
        price: 2075,
        discount: 0,
        tax: 0,
        subtotal: 10375,
      },
      {
        product: "Wireless Mouse",
        image:
          "https://www.pexels.com/photo/elegant-woman-in-floral-saree-on-stylish-staircase-35399678/",
        qty: "3 pc",
        price: 45,
        discount: 0,
        tax: 0,
        subtotal: 135,
      },
    ],
  },
  {
    key: "SALE-102",
    invoice: "SALE-102",
    date: "06-01-2026",
    customer: "Walk In Customer",
    salesStatus: "Ordered",
    total: 3627.31,
    paid: 2849,
    due: 778.31,
    paymentStatus: "Partially Paid",
    products: [
      {
        product: "Desk Lamp",
        qty: "2 pc",
        price: 45,
        discount: 0,
        tax: 0,
        subtotal: 90,
      },
    ],
  },
];

/* ---------------- STATUS TAG HELPERS ---------------- */

const paymentTag = {
  Paid: <Tag color="green">Paid</Tag>,
  "Partially Paid": <Tag color="orange">Partially Paid</Tag>,
  Unpaid: <Tag color="red">Unpaid</Tag>,
};

const salesStatusTag = {
  Shipping: <Tag color="purple">Shipping</Tag>,
  Delivered: <Tag color="green">Delivered</Tag>,
  Ordered: <Tag color="blue">Ordered</Tag>,
  Confirmed: <Tag color="cyan">Confirmed</Tag>,
};

/* ---------------- Summary Card ---------------- */

function SummaryCard({ title, value, bg }) {
  return (
    <div className={`rounded-lg p-4 ${bg}`}>
      <p className="text-gray-500 text-sm">{title}</p>
      <p className="text-2xl font-semibold mt-1">{value}</p>
    </div>
  );
}

/* ---------------- COMPONENT ---------------- */

export default function RecentStockHistory() {
  const [expandedRow, setExpandedRow] = useState(null);
  const [activeTab, setActiveTab] = useState("sales");
  const toggleExpand = (key) => {
    setExpandedRow(expandedRow === key ? null : key);
  };

  /* ---------- Action Menu ---------- */
  const actionMenu = (
    <Menu>
      <Menu.Item>View</Menu.Item>
      <Menu.Item>Edit</Menu.Item>
      <Menu.Item>View Payments</Menu.Item>
      <Menu.Item>POS Invoice</Menu.Item>
      <Menu.Item>Download Invoice</Menu.Item>
      <Menu.Item>Print Invoice</Menu.Item>
    </Menu>
  );

  /* ---------- Main Columns ---------- */
  const columns = [
    {
      title: "",
      width: 50,
      render: (_, record) => (
        <Button
          type="text"
          icon={
            expandedRow === record.key ? <MinusOutlined /> : <PlusOutlined />
          }
          onClick={() => toggleExpand(record.key)}
        />
      ),
    },
    {
      title: "Invoice Number",
      dataIndex: "invoice",
      sorter: (a, b) => a.invoice.localeCompare(b.invoice),
      // render: (v) => <span className="text-blue-600 font-medium">{v}</span>,
      render: (_, record) => <InvoiceLink record={record} />,
    },
    {
      title: "Sales Date",
      dataIndex: "date",
      sorter: (a, b) => new Date(a.date) - new Date(b.date),
    },
    {
      title: "Customer",
      dataIndex: "customer",
      sorter: (a, b) => a.customer.localeCompare(b.customer),
      sortDirections: ["ascend", "descend"],
      render: (v) => (
        <div className="flex items-center gap-2">
          <Avatar icon={<UserOutlined />} />
          <span className="text-blue-600">{v}</span>
        </div>
      ),
    },
    {
      title: "Sales Status",
      dataIndex: "salesStatus",
      sorter: (a, b) => a.customer.localeCompare(b.customer),
      sortDirections: ["ascend", "descend"],
      render: (v) => salesStatusTag[v],
    },
    {
      title: "Total Amount",
      dataIndex: "total",
      sorter: (a, b) => a.total - b.total,
      render: (v) => `$${v.toLocaleString()}`,
    },
    {
      title: "Paid Amount",
      dataIndex: "paid",
      sorter: (a, b) => a.paid - b.paid,
      render: (v) => `$${v.toLocaleString()}`,
    },
    {
      title: "Due Amount",
      dataIndex: "due",
      sorter: (a, b) => a.due - b.due,
      render: (v) => `$${v.toLocaleString()}`,
    },
    {
      title: "Payment Status",
      dataIndex: "paymentStatus",
      sorter: (a, b) => a.salesStatus.localeCompare(b.salesStatus), // ✅ alphabetical
      sortDirections: ["ascend", "descend"],
      render: (v) => paymentTag[v],
    },
    {
      title: "Action",
      render: () => (
        <Dropdown overlay={actionMenu} trigger={["click"]}>
          <Button icon={<MoreOutlined />} />
        </Dropdown>
      ),
    },
  ];

  /* ---------- Expanded Product Table ---------- */
  const expandedRowRender = (record) => {
    const productColumns = [
      {
        title: "Product",
        dataIndex: "product",
        render: (_, record) => (
          <div className="flex items-center gap-3 py-2">
            <Avatar shape="square" size={40} src={record.image} />
            <span className="font-medium">{record.product}</span>
          </div>
        ),
      },
      { title: "Quantity", dataIndex: "qty" },
      { title: "Unit Price", dataIndex: "price", render: (v) => `$${v}` },
      { title: "Discount", dataIndex: "discount", render: (v) => `$${v}` },
      { title: "Tax", dataIndex: "tax", render: (v) => `$${v}` },
      { title: "SubTotal", dataIndex: "subtotal", render: (v) => `$${v}` },
    ];

    return (
      <Table
        columns={productColumns}
        dataSource={record.products}
        pagination={false}
        size="small"
        rowKey={(row) => row.product}
      />
    );
  };

  return (
    <Card className="rounded-lg">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-semibold mb-4">Recent Stock History</h3>
        </div>
        <div>
          <Tabs activeKey={activeTab} onChange={setActiveTab}>
            <TabPane tab="Sales" key="sales" />
            <TabPane tab="Purchases" key="purchases" />
            <TabPane tab="Purchase Return / Dr. Note" key="purchaseReturn" />
            <TabPane tab="Sales Return / Cr. Note" key="salesReturn" />
          </Tabs>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 space-y-4">
          <SummaryCard title="Total Sales Items" value="463" bg="bg-green-50" />
          <SummaryCard
            title="Total Sales Returns Items"
            value="174"
            bg="bg-red-50"
          />
          <SummaryCard
            title="Total Purchase Items"
            value="397"
            bg="bg-blue-50"
          />
          <SummaryCard
            title="Total Purchase Returns Items"
            value="146"
            bg="bg-yellow-50"
          />
        </div>

        <div className="lg:col-span-3 overflow-x-auto">
          <Table
            columns={columns}
            dataSource={dataSource}
            expandable={{
              expandedRowRender,
              expandedRowKeys: expandedRow ? [expandedRow] : [],
              expandIconColumnIndex: -1,
            }}
            pagination={{ pageSize: 5 }}
            rowClassName="hover:bg-gray-50"
            scroll={{ x: "max-content" }}
          />
        </div>
      </div>
    </Card>
  );
}
