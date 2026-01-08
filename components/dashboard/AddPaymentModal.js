import { Modal, Form, Input, Select, DatePicker, Button } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { useState } from "react";
import AddPaymentModeModal from "./AddPaymentModeModal";

export default function AddPaymentModal({ open, onClose, maxAmount }) {
  const [modeModalOpen, setModeModalOpen] = useState(false);

  return (
    <Modal
      open={open}
      title="Add New Payment"
      onCancel={onClose}
      footer={null}
      width={500}
    >
      <Form layout="vertical">
        <Form.Item label="Payment Date" required>
          <DatePicker className="w-full" />
        </Form.Item>

        <Form.Item label="Payment Mode" required>
          <div className="flex gap-2">
            <Select
              className="flex-1"
              placeholder="Select Payment Mode"
              options={[
                { label: "Cash", value: "cash" },
                { label: "Bank Transfer", value: "bank" },
              ]}
            />
            <Button
              icon={<PlusOutlined />}
              onClick={() => setModeModalOpen(true)}
            />
          </div>
        </Form.Item>

        <AddPaymentModeModal
          open={modeModalOpen}
          onClose={() => setModeModalOpen(false)}
        />

        <Form.Item label="Amount" required>
          <Input prefix="$" placeholder="Please Enter Amount" />
          <p className="text-xs text-blue-500 mt-1">Max. Amount ${maxAmount}</p>
        </Form.Item>

        <Form.Item label="Notes">
          <Input.TextArea rows={3} />
        </Form.Item>

        <div className="flex justify-end gap-2 mt-4">
          <Button onClick={onClose}>Cancel</Button>
          <Button type="primary">Create</Button>
        </div>
      </Form>
    </Modal>
  );
}
