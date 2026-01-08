"use client";

import { Layout, DatePicker, Button } from "antd";
import Sidebar from "@/components/dashboard/Sidebar";
import StatsCards from "@/components/dashboard/StatsCards";
import SalesPurchaseChart from "@/components/dashboard/SalesPurchaseChart";
import TopSellingProduct from "@/components/dashboard/TopSellingProduct";
import RecentStockHistory from "@/components/dashboard/RecentStockHistory";
import PaymentsChart from "@/components/dashboard/PaymentsChart";
import StockAlert from "@/components/dashboard/StockAlert";
import TopCustomers from "@/components/dashboard/TopCustomers";

const { Content } = Layout;

export default function Home() {
  return (
    <Layout className="min-h-screen">
      <Sidebar />

      <Layout>
        <Content className="p-6 space-y-6">
          {/* Header */}
          <div className="w-full bg-white p-5">
            <h1 className="text-xl font-semibold">Dashboard</h1>
          </div>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pt-10 pb-10">
            <DatePicker.RangePicker />
            <div className="flex flex-wrap gap-2">
              <Button>Today</Button>
              <Button>Yesterday</Button>
              <Button>Last 7 Days</Button>
              <Button>This Month</Button>
              <Button>This Year</Button>
            </div>
          </div>

          {/* Stats */}
          <StatsCards />

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* 1/4 width */}
            <div className="lg:col-span-1">
              <TopSellingProduct />
            </div>

            {/* 3/4 width */}
            <div className="lg:col-span-3">
              <SalesPurchaseChart />
            </div>
          </div>

          {/* Recent Stock */}
          <RecentStockHistory />

          {/* Payments */}
          <PaymentsChart />

          {/* Bottom Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <StockAlert />
            </div>
            <TopCustomers />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}
