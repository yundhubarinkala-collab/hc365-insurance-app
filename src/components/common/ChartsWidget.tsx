import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const analyticsData = [
  { month: 'Jan', premium: 1250, claims: 0, savings: 320 },
  { month: 'Feb', premium: 1250, claims: 0, savings: 320 },
  { month: 'Mar', premium: 1250, claims: 12000, savings: 1500 },
  { month: 'Apr', premium: 1250, claims: 0, savings: 320 },
  { month: 'May', premium: 1250, claims: 0, savings: 320 },
  { month: 'Jun', premium: 1250, claims: 0, savings: 320 },
  { month: 'Jul', premium: 1250, claims: 65000, savings: 4500 },
];

const categoryPieData = [
  { name: 'Health', value: 45, color: '#2563EB' },
  { name: 'Life', value: 25, color: '#7C3AED' },
  { name: 'Motor', value: 20, color: '#06B6D4' },
  { name: 'Travel', value: 10, color: '#10B981' },
];

interface ChartsWidgetProps {
  type?: 'area' | 'bar' | 'pie';
  isDarkMode?: boolean;
}

export const ChartsWidget: React.FC<ChartsWidgetProps> = ({ type = 'area', isDarkMode }) => {
  if (type === 'pie') {
    return (
      <div className="h-64 w-full flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={categoryPieData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={85}
              paddingAngle={5}
              dataKey="value"
            >
              {categoryPieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: isDarkMode ? '#1E293B' : '#FFFFFF',
                borderRadius: '12px',
                borderColor: isDarkMode ? '#334155' : '#E2E8F0',
                color: isDarkMode ? '#F8FAFC' : '#0F172A',
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    );
  }

  if (type === 'bar') {
    return (
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={analyticsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#334155' : '#F1F5F9'} />
            <XAxis dataKey="month" stroke={isDarkMode ? '#94A3B8' : '#64748B'} fontSize={12} />
            <YAxis stroke={isDarkMode ? '#94A3B8' : '#64748B'} fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: isDarkMode ? '#1E293B' : '#FFFFFF',
                borderRadius: '12px',
                borderColor: isDarkMode ? '#334155' : '#E2E8F0',
              }}
            />
            <Bar dataKey="claims" fill="#06B6D4" radius={[6, 6, 0, 0]} name="Claim Settlement (₹)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={analyticsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorPremium" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2563EB" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#334155' : '#F1F5F9'} />
          <XAxis dataKey="month" stroke={isDarkMode ? '#94A3B8' : '#64748B'} fontSize={12} />
          <YAxis stroke={isDarkMode ? '#94A3B8' : '#64748B'} fontSize={12} />
          <Tooltip
            contentStyle={{
              backgroundColor: isDarkMode ? '#1E293B' : '#FFFFFF',
              borderRadius: '12px',
              borderColor: isDarkMode ? '#334155' : '#E2E8F0',
            }}
          />
          <Area
            type="monotone"
            dataKey="premium"
            stroke="#2563EB"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#colorPremium)"
            name="Premium Paid (₹)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
