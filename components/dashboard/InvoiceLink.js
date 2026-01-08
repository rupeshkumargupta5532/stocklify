import { useState } from "react";
import { Typography } from "antd";
import SalesDetailsModal from "./SalesDetailsModal";

const { Link } = Typography;

export default function InvoiceLink({ record }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Link onClick={() => setOpen(true)} className="font-medium">
        {record.invoice}
      </Link>

      <SalesDetailsModal
        open={open}
        onClose={() => setOpen(false)}
        sale={record}
      />
    </>
  );
}
