'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
  AreaChart,
  Area,
} from 'recharts';

const salesData = [
  { month: 'Jan', sales: 450000, purchase: 120000 },
  { month: 'Feb', sales: 380000, purchase: 95000 },
  { month: 'Mar', sales: 520000, purchase: 140000 },
  { month: 'Apr', sales: 490000, purchase: 110000 },
  { month: 'May', sales: 556073, purchase: 85000 },
  { month: 'Jun', sales: 610000, purchase: 150000 },
];

const dcStatusData = [
  { name: 'Open', value: 435, color: '#F59E0B' },
  { name: 'Closed', value: 753, color: '#16A34A' },
];

const ordersData = [
  { month: 'Jan', orders: 380 },
  { month: 'Feb', orders: 420 },
  { month: 'Mar', orders: 510 },
  { month: 'Apr', orders: 480 },
  { month: 'May', orders: 550 },
  { month: 'Jun', orders: 628 },
];

const revenueData = [
  { month: 'Jan', revenue: 320000 },
  { month: 'Feb', revenue: 380000 },
  { month: 'Mar', revenue: 450000 },
  { month: 'Apr', revenue: 420000 },
  { month: 'May', revenue: 520000 },
  { month: 'Jun', revenue: 556073 },
];

const categoryData = [
  { name: 'Electronics', value: 45, color: '#2563EB' },
  { name: 'Clothing', value: 30, color: '#0EA5A4' },
  { name: 'Furniture', value: 25, color: '#94A3B8' },
];

export function SalesChart() {
  return (
    <div style={{ backgroundColor: 'var(--card-bg)' }} className="rounded-xl p-6 h-full">
      <h3 style={{ color: 'var(--text-primary)' }} className="text-sm font-semibold mb-4 font-display">Sales vs Purchase</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={salesData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
          <XAxis dataKey="month" stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `${v/1000}k`} />
          <Tooltip
            contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB', boxShadow: 'none', fontFamily: 'Inter' }}
            formatter={(value) => [`₹${Number(value).toLocaleString()}`, '']}
          />
          <Legend wrapperStyle={{ fontSize: '12px', fontFamily: 'Inter' }} />
          <Bar dataKey="sales" name="Sales" fill="#2563EB" radius={[4, 4, 0, 0]} />
          <Bar dataKey="purchase" name="Purchase" fill="#94A3B8" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function DCStatusChart() {
  return (
    <div style={{ backgroundColor: 'var(--card-bg)' }} className="rounded-xl p-6 h-full">
      <h3 style={{ color: 'var(--text-primary)' }} className="text-sm font-semibold mb-2 font-display">DC Status</h3>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={dcStatusData}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={75}
            paddingAngle={3}
            dataKey="value"
          >
            {dcStatusData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB', boxShadow: 'none', fontFamily: 'Inter' }}
          />
          <Legend wrapperStyle={{ fontSize: '11px', fontFamily: 'Inter' }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function CategoryChart() {
  return (
    <div style={{ backgroundColor: 'var(--card-bg)' }} className="rounded-xl p-6 h-full">
      <h3 style={{ color: 'var(--text-primary)' }} className="text-sm font-semibold mb-2 font-display">Top Categories</h3>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={categoryData}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={75}
            paddingAngle={3}
            dataKey="value"
          >
            {categoryData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB', boxShadow: 'none', fontFamily: 'Inter' }}
          />
          <Legend wrapperStyle={{ fontSize: '11px', fontFamily: 'Inter' }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function OrdersTrendChart() {
  return (
    <div style={{ backgroundColor: 'var(--card-bg)' }} className="rounded-xl p-6 h-full">
      <h3 style={{ color: 'var(--text-primary)' }} className="text-sm font-semibold mb-4 font-display">Orders Trend</h3>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={ordersData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
          <XAxis dataKey="month" stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip
            contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB', boxShadow: 'none', fontFamily: 'Inter' }}
          />
          <Line
            type="monotone"
            dataKey="orders"
            name="Orders"
            stroke="#2563EB"
            strokeWidth={2}
            dot={{ fill: '#2563EB', strokeWidth: 0, r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function RevenueChart() {
  return (
    <div style={{ backgroundColor: 'var(--card-bg)' }} className="rounded-xl p-6 h-full">
      <h3 style={{ color: 'var(--text-primary)' }} className="text-sm font-semibold mb-4 font-display">Revenue Overview</h3>
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={revenueData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
          <XAxis dataKey="month" stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `${v/1000}k`} />
          <Tooltip
            contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB', boxShadow: 'none', fontFamily: 'Inter' }}
            formatter={(value) => [`₹${Number(value).toLocaleString()}`, 'Revenue']}
          />
          <Area
            type="monotone"
            dataKey="revenue"
            stroke="#2563EB"
            fill="#2563EB20"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
