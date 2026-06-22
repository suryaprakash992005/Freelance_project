import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp, DollarSign, Calendar, Clock, BarChart3, PieChart as PieIcon,
  Layers, ArrowUpRight, ArrowDownRight, Award, FolderOpen, Percent
} from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { StatCard } from '../../components/ui/Card';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Legend
} from 'recharts';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';
import {
  projectsChartData, earningsChartData, categoryPieData
} from '../../data/mockData';

export const AnalyticsPage: React.FC = () => {
  const { isDark } = useTheme();
  const { role } = useAuth();
  const [timeframe, setTimeframe] = useState<'30days' | '6months' | '1year'>('6months');

  const gridColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
  const labelColor = isDark ? '#9ca3af' : '#6b7280';

  // Client stats
  const clientStats = [
    { label: 'Total Invested', value: '$84,200', change: 18.2, changeLabel: 'vs last period', trend: 'up' as const, icon: <DollarSign size={18} />, iconColor: 'bg-brand-100 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400' },
    { label: 'Active Milestones', value: '4', change: -10, changeLabel: 'vs last month', trend: 'down' as const, icon: <Layers size={18} />, iconColor: 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400' },
    { label: 'Average Contract', value: '$5,250', change: 8.4, changeLabel: 'per project', trend: 'up' as const, icon: <Clock size={18} />, iconColor: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400' },
    { label: 'Project Hire Rate', value: '82%', change: 2.1, changeLabel: 'success rate', trend: 'up' as const, icon: <Percent size={18} />, iconColor: 'bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400' },
  ];

  // Freelancer stats
  const freelancerStats = [
    { label: 'Net Earnings', value: '$187,400', change: 24.5, changeLabel: 'vs last year', trend: 'up' as const, icon: <DollarSign size={18} />, iconColor: 'bg-brand-100 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400' },
    { label: 'Completed Jobs', value: '156', change: 12.3, changeLabel: 'overall', trend: 'up' as const, icon: <FolderOpen size={18} />, iconColor: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400' },
    { label: 'Avg Hourly Rate', value: '$95/hr', change: 5.5, changeLabel: 'billable rate', trend: 'up' as const, icon: <Clock size={18} />, iconColor: 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400' },
    { label: 'Success Score', value: '99%', change: 1, changeLabel: 'top rated status', trend: 'up' as const, icon: <Award size={18} />, iconColor: 'bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400' },
  ];

  const activeStats = role === 'client' ? clientStats : freelancerStats;

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="section-title">Analytics</h1>
          <p className="section-subtitle mt-1">
            {role === 'client'
              ? 'Track your project investments, contract metrics, and spend activity.'
              : 'Monitor your earnings, expenses, hourly trends, and work performance.'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {(['30days', '6months', '1year'] as const).map(tf => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors ${
                timeframe === tf
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'bg-white dark:bg-white/5 border border-gray-100 dark:border-white/5 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
            >
              {tf === '30days' ? '30 Days' : tf === '6months' ? '6 Months' : '1 Year'}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {activeStats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <StatCard {...stat} />
          </motion.div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Main Financial Trend Chart */}
        <div className="lg:col-span-2 card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-base font-bold text-gray-900 dark:text-white">
                {role === 'client' ? 'Spend Analytics' : 'Revenue Growth'}
              </h2>
              <p className="text-xs text-gray-400 mt-0.5">
                {role === 'client' ? 'Monthly platform outflow analysis' : 'Gross earnings vs estimated fees'}
              </p>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={earningsChartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: labelColor }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: labelColor }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  background: isDark ? '#111118' : '#fff',
                  border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}`,
                  borderRadius: 12,
                  fontSize: 12
                }}
              />
              <Area
                type="monotone"
                dataKey={role === 'client' ? 'expenses' : 'earnings'}
                stroke="#4f46e5"
                strokeWidth={2.5}
                fill="url(#colorRevenue)"
                name={role === 'client' ? 'Escrow Released' : 'Earnings ($)'}
              />
              {role === 'freelancer' && (
                <Area
                  type="monotone"
                  dataKey="expenses"
                  stroke="#8b5cf6"
                  strokeWidth={2}
                  fill="url(#colorExpense)"
                  name="Platform Fees ($)"
                />
              )}
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Categories Distribution */}
        <div className="card p-6">
          <div className="mb-4">
            <h2 className="text-base font-bold text-gray-900 dark:text-white">Category Distribution</h2>
            <p className="text-xs text-gray-400 mt-0.5">Projects distribution by area</p>
          </div>

          <div className="h-[200px] relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {categoryPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: isDark ? '#111118' : '#fff',
                    border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}`,
                    borderRadius: 12,
                    fontSize: 11
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-1.5 mt-3 max-h-[90px] overflow-y-auto pr-1">
            {categoryPieData.map(entry => (
              <div key={entry.name} className="flex justify-between items-center text-xs">
                <span className="flex items-center gap-2 text-gray-500">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
                  {entry.name}
                </span>
                <span className="font-bold text-gray-800 dark:text-gray-255">{entry.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Second Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Project Pipeline (Clients) / Bid Conversion (Freelancers) */}
        <div className="card p-6">
          <h2 className="text-base font-bold text-gray-900 dark:text-white mb-1">
            {role === 'client' ? 'Proposals Success Ratio' : 'Proposal Success Rate'}
          </h2>
          <p className="text-xs text-gray-400 mb-6">
            {role === 'client' ? 'Comparing received proposals against hires' : 'Bids submitted vs interviews vs hires'}
          </p>

          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-gray-400">Escrow milestones released</span>
                <span className="font-bold text-emerald-500">92%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '92%' }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-gray-400">Response Rate (within 1 hr)</span>
                <span className="font-bold text-indigo-500">85%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '85%' }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-gray-400">Repeat Hire/Contract Ratio</span>
                <span className="font-bold text-violet-500">42%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '42%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Performance Bar Chart */}
        <div className="lg:col-span-2 card p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold text-gray-900 dark:text-white">Monthly Operations Breakdown</h2>
              <p className="text-xs text-gray-400 mt-0.5">Projects created vs closed metrics</p>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={projectsChartData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: labelColor }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: labelColor }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  background: isDark ? '#111118' : '#fff',
                  border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}`,
                  borderRadius: 12,
                  fontSize: 11
                }}
              />
              <Bar dataKey="created" fill="#4f46e5" radius={[3, 3, 0, 0]} name="Initiated Jobs" />
              <Bar dataKey="completed" fill="#10b981" radius={[3, 3, 0, 0]} name="Completed Jobs" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </DashboardLayout>
  );
};
