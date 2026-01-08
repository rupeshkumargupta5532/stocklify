import { Table, Empty } from "antd";

export default function PaymentsTable() {
  return (
    <Table
      columns={[
        { title: "Amount", dataIndex: "amount" },
        { title: "Payment Mode", dataIndex: "mode" },
        { title: "Date", dataIndex: "date" },
      ]}
      dataSource={[]}
      locale={{ emptyText: <Empty description="No data" /> }}
      pagination={false}
    />
  );
}
