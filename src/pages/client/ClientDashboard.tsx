import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FolderOpen, PlusCircle, FileText, TrendingUp,
  CheckCircle, Clock, BarChart3, ArrowRight,
  Calendar, DollarSign, Users, Star, Activity
} from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { StatCard } from '../../components/ui/Card';
import { Badge, StatusBadge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { Button } from '../../components/ui/Button';
import { mockProjects, mockProposals, mockNotifications, projectsChartData } from '../../data/mockData';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar
} from 'recharts';
import { useTheme } from '../../contexts/ThemeContext';

const recentActivities = [
  { id: 1, text: 'New proposal from Ethan Hartley on "Analytics Dashboard"', time: '2 hours ago', icon: '📄', color: 'bg-brand-50 dark:bg-brand-900/20 text-brand-600' },
  { id: 2, text: 'Marcus Chen accepted your invitation for "React Native App"', time: '5 hours ago', icon: '✅', color: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600' },
  { id: 3, text: 'Deliverable submitted for review on "E-Commerce Platform"', time: '1 day ago', icon: '📦', color: 'bg-amber-50 dark:bg-amber-900/20 text-amber-600' },
  { id: 4, text: 'Payment of $3,000 released to Marcus Chen', time: '2 days ago', icon: '💰', color: 'bg-violet-50 dark:bg-violet-900/20 text-violet-600' },
  { id: 5, text: 'Sofia Andreev completed "Brand Identity" project', time: '3 days ago', icon: '🎉', color: 'bg-pink-50 dark:bg-pink-900/20 text-pink-600' },
];

export const ClientDashboard: React.FC = () => {
  const { isDark } = useTheme();
  const chartColor = isDark ? '#818cf8' : '#4f46e5';
  const gridColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';

  const stats = [
    { label: 'Total Projects', value: '24', change: 12, changeLabel: 'vs last month', trend: 'up' as const, icon: <FolderOpen size={18} />, iconColor: 'bg-brand-100 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400' },
    { label: 'Active Projects', value: '8', change: 4, changeLabel: 'in progress', trend: 'up' as const, icon: <Activity size={18} />, iconColor: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400' },
    { label: 'Pending Proposals', value: '23', change: 8, changeLabel: 'awaiting review', trend: 'neutral' as const, icon: <FileText size={18} />, iconColor: 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400' },
    { label: 'Completed Projects', value: '16', change: 3, changeLabel: 'this month', trend: 'up' as const, icon: <CheckCircle size={18} />, iconColor: 'bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400' },
  ];

  return (
    <DashboardLayout>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="section-title">Client Dashboard</h1>
          <p className="section-subtitle mt-1">Welcome back! Here's what's happening with your projects.</p>
        </div>
        <Link to="/client/create-project">
          <Button variant="gradient" size="md" leftIcon={<PlusCircle size={16} />}>
            Post New Project
          </Button>
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <StatCard {...s} />
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
        {/* Area Chart */}
        <div className="lg:col-span-2 card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-base font-semibold text-gray-900 dark:text-white">Project Activity</h2>
              <p className="text-xs text-gray-400 mt-0.5">Created vs Completed over 6 months</p>
            </div>
            <select className="text-xs border border-gray-200 dark:border-white/10 rounded-lg px-2 py-1.5 bg-transparent text-gray-600 dark:text-gray-400">
              <option>Last 6 months</option>
              <option>Last year</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={projectsChartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorCreated" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: isDark ? '#9ca3af' : '#6b7280' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: isDark ? '#9ca3af' : '#6b7280' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: isDark ? '#1a1a2e' : '#fff', border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)'}`, borderRadius: 12, fontSize: 12 }}
              />
              <Area type="monotone" dataKey="created" stroke="#4f46e5" strokeWidth={2} fill="url(#colorCreated)" name="Created" />
              <Area type="monotone" dataKey="completed" stroke="#10b981" strokeWidth={2} fill="url(#colorCompleted)" name="Completed" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Proposal Analytics */}
        <div className="card p-6">
          <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-1">Proposal Analytics</h2>
          <p className="text-xs text-gray-400 mb-6">Proposals received monthly</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={projectsChartData} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: isDark ? '#9ca3af' : '#6b7280' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: isDark ? '#9ca3af' : '#6b7280' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: isDark ? '#1a1a2e' : '#fff', border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)'}`, borderRadius: 12, fontSize: 11 }}
              />
              <Bar dataKey="proposals" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="Proposals" />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">Avg response time</span>
              <span className="font-semibold text-gray-900 dark:text-white">4.2 hours</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">Acceptance rate</span>
              <span className="font-semibold text-emerald-600">23%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Recent Projects */}
        <div className="lg:col-span-2 card p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base font-semibold text-gray-900 dark:text-white">Recent Projects</h2>
            <Link to="/projects" className="text-xs text-brand-600 dark:text-brand-400 font-medium hover:underline flex items-center gap-1">
              View all <ArrowRight size={12} />
            </Link>
          </div>
          <div className="space-y-3">
            {mockProjects.slice(0, 5).map(project => (
              <Link
                key={project.id}
                to={`/projects/${project.id}`}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-white/[0.04] transition-colors group"
              >
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-100 to-violet-100 dark:from-brand-900/30 dark:to-violet-900/30 flex items-center justify-center flex-shrink-0">
                  <FolderOpen size={16} className="text-brand-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-800 dark:text-gray-200 group-hover:text-brand-600 dark:group-hover:text-brand-400 truncate transition-colors">
                    {project.title}
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <StatusBadge status={project.status} />
                    <span className="text-xs text-gray-400">{project.proposalCount} proposals</span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-sm font-semibold text-gray-700 dark:text-gray-300">${project.budget.max.toLocaleString()}</div>
                  <div className="flex items-center gap-1 text-xs text-gray-400 mt-0.5">
                    <Calendar size={10} />
                    {new Date(project.deadline).toLocaleDateString('en', { month: 'short', day: 'numeric' })}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base font-semibold text-gray-900 dark:text-white">Recent Activity</h2>
          </div>
          <div className="space-y-4">
            {recentActivities.map(activity => (
              <div key={activity.id} className="flex gap-3">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm flex-shrink-0 ${activity.color}`}>
                  {activity.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed">{activity.text}</p>
                  <p className="text-[10px] text-gray-400 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};
