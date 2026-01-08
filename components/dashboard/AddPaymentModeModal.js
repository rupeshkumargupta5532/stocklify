import { Modal, Form, Input, Segmented, Button } from "antd";

export default function AddPaymentModeModal({ open, onClose }) {
  return (
    <Modal
      open={open}
      title="Add New Payment Mode"
      onCancel={onClose}
      footer={null}
      width={500}
    >
      <Form layout="vertical">
        <Form.Item label="Payment Mode Name" required>
          <Input placeholder="Please Enter Payment Mode Name" />
        </Form.Item>

        <Form.Item label="Mode Type">
          <Segmented
            options={[
              { label: "Cash", value: "cash" },
              { label: "Bank", value: "bank" },
            ]}
            defaultValue="bank"
          />
        </Form.Item>

        <div className="flex justify-end gap-2 mt-6">
          <Button onClick={onClose}>Cancel</Button>
          <Button type="primary">Create</Button>
        </div>
      </Form>
    </Modal>
  );
}
