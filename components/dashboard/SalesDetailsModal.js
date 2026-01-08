import { Drawer, Button, Tabs, Tag, Progress } from "antd";
import { PlusOutlined, DownloadOutlined } from "@ant-design/icons";
import { useState } from "react";
import OrderItemsTable from "./OrderItemsTable";
import PaymentsTable from "./PaymentsTable";
import AddPaymentModal from "./AddPaymentModal";

export default function SalesDetailsModal({ open, onClose, sale }) {
  const [paymentOpen, setPaymentOpen] = useState(false);

  return (
    <>
      <Drawer
        open={open}
        onClose={onClose}
        width={800}
        placement="right"
        closable={true}
        bodyStyle={{ paddingBottom: 24 }}
        headerStyle={{ borderBottom: "1px solid #f0f0f0" }}
        footer={null}
        mask={(blur = false)}
        title={
          <div className="flex justify-between items-center w-full">
            <div>
              <div className="flex items-center gap-3">
                <span className="text-lg font-semibold">#{sale.invoice}</span>
                <Tag color="red">Unpaid</Tag>
              </div>
              {/* Progress */}
              <Progress percent={0} showInfo width={1000}/>
            </div>

            <div className="flex gap-2">
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => setPaymentOpen(true)}
              >
                Add New Payment
              </Button>

              <Button icon={<DownloadOutlined />}>Invoice</Button>
            </div>
          </div>
        }
      >
        {/* Details Grid */}
        <div className="grid grid-cols-3 gap-6 mt-6 text-sm">
          <Detail label="Order Date" value={sale.date} />
          <Detail label="Invoice Number" value={sale.invoice} />
          <Detail label="Customer" value={sale.customer} />
          <Detail
            label="Order Status"
            value={<Tag color="green">Delivered</Tag>}
          />
          <Detail
            label="Payment Status"
            value={<Tag color="red">Unpaid</Tag>}
          />
          <Detail label="Order Taken By" value="Imani Wiegand" />
          <Detail label="Total Amount" value={`$${sale.total}`} />
          <Detail label="Paid Amount" value={`$${sale.paid}`} />
          <Detail label="Due Amount" value={`$${sale.due}`} />
        </div>

        {/* Tabs */}
        <Tabs
          className="mt-6"
          items={[
            {
              key: "payments",
              label: "Payments",
              children: <PaymentsTable />,
            },
            {
              key: "items",
              label: "Order Items",
              children: <OrderItemsTable products={sale.products} />,
            },
          ]}
        />
      </Drawer>

      <AddPaymentModal
        open={paymentOpen}
        onClose={() => setPaymentOpen(false)}
        maxAmount={sale.due}
      />
    </>
  );
}

const Detail = ({ label, value }) => (
  <div>
    <p className="text-gray-500">{label}:</p>
    <p className="font-medium mt-1">{value}</p>
  </div>
);
