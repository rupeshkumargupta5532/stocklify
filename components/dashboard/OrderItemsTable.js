import { Table, Avatar } from "antd";

export default function OrderItemsTable({ products }) {
  const columns = [
    {
      title: "Product",
      render: (_, r) => (
        <div className="flex items-center gap-3 py-2">
          <Avatar shape="square" size={40} src={r.image} />
          <span>{r.product}</span>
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
      columns={columns}
      dataSource={products}
      pagination={false}
      rowKey="product"
    />
  );
}
