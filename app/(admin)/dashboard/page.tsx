'use client';

import { SalesChart, DCStatusChart, CategoryChart, OrdersTrendChart, RevenueChart } from '../../components/Charts';

export default function DashboardPage() {
  return (
    <div style={{ backgroundColor: 'var(--background)' }} className="p-6 min-h-full">
      <div className="mb-6">
        <h1 style={{ color: 'var(--text-primary)' }} className="text-xl font-semibold font-display">Dashboard</h1>
        <p style={{ color: 'var(--text-secondary)' }} className="text-sm">Control Panel Overview</p>
      </div>

      <div className="grid grid-cols-4 gap-6 mb-6">
        <div className="col-span-2">
          <SalesChart />
        </div>
        <div className="col-span-1">
          <DCStatusChart />
        </div>
        <div className="col-span-1">
          <CategoryChart />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <OrdersTrendChart />
        <RevenueChart />
      </div>
    </div>
  );
}
