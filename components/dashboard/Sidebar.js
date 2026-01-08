"use client";

import { Layout, Menu } from "antd";
import {
  DashboardOutlined,
  ShoppingCartOutlined,
  ShopOutlined,
  SettingOutlined,
} from "@ant-design/icons";

const { Sider } = Layout;

export default function Sidebar() {
  return (
    <Sider breakpoint="lg" collapsedWidth="0" className="!bg-[#0B1C2D]">
      <div className="h-16 flex items-center justify-center text-white font-bold text-lg">
        STOCKIFLY
      </div>

      <Menu
        theme="dark"
        mode="inline"
        defaultSelectedKeys={["1"]}
        className="!bg-[#0B1C2D]"
        items={[
          {
            key: "1",
            icon: <DashboardOutlined />,
            label: "Dashboard",
          },
          {
            key: "2",
            icon: <ShopOutlined />,
            label: "Products",
          },
          {
            key: "3",
            icon: <ShoppingCartOutlined />,
            label: "Sales",
          },
          {
            key: "4",
            icon: <SettingOutlined />,
            label: "Settings",
          },
        ]}
      />
    </Sider>
  );
}
