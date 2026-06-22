import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Briefcase, CheckCircle, DollarSign, FileText, TrendingUp,
  ArrowRight, Clock, Star, Bell, Activity
} from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { StatCard } from '../../components/ui/Card';
import { StatusBadge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { mockProjects, mockProposals, earningsChartData } from '../../data/mockData';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts';
import { useTheme } from '../../contexts/ThemeContext';

const recommendations = mockProjects.filter(p => p.status === 'open').slice(0, 3);

const timelineActivities = [
  { id: 1, title: 'Proposal accepted!', desc: 'HealthFirst Digital accepted your proposal for React Native App', time: '2h ago', icon: '🎉', type: 'success' },
  { id: 2, title: 'New project match', desc: 'SaaS Dashboard project matches your React & TypeScript skills', time: '5h ago', icon: '🎯', type: 'info' },
  { id: 3, title: 'Milestone approved', desc: 'Milestone 1 approved. Payment of $3,000 released', time: '1d ago', icon: '✅', type: 'success' },
  { id: 4, title: 'Client message', desc: 'HealthFirst Digital sent you a message about Milestone 2', time: '2d ago', icon: '💬', type: 'message' },
];

export const FreelancerDashboard: React.FC = () => {
  const { isDark } = useTheme();
  const gridColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';

  const pieCategoryData = [
    { name: 'Web Dev', value: 55, color: '#6366f1' },
    { name: 'Mobile', value: 25, color: '#8b5cf6' },
    { name: 'Design', value: 20, color: '#ec4899' },
  ];

  const stats = [
    { label: 'Applied Projects', value: '14', change: 3, changeLabel: 'this month', trend: 'up' as const, icon: <FileText size={18} />, iconColor: 'bg-brand-100 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400' },
    { label: 'Active Projects', value: '3', change: 1, changeLabel: 'in progress', trend: 'up' as const, icon: <Activity size={18} />, iconColor: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400' },
    { label: 'Completed', value: '87', change: 5, changeLabel: 'all time', trend: 'up' as const, icon: <CheckCircle size={18} />, iconColor: 'bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400' },
    { label: 'Total Earned', value: '$98.2K', change: 18, changeLabel: 'vs last year', trend: 'up' as const, icon: <DollarSign size={18} />, iconColor: 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400' },
  ];

  return (
    <DashboardLayout>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="section-title">Freelancer Dashboard</h1>
          <p className="section-subtitle mt-1">Here's your performance overview and recommended opportunities.</p>
        </div>
        <Link to="/projects">
          <button className="btn btn-gradient btn-md flex items-center gap-2">
            <Briefcase size={16} /> Find Projects
          </button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <StatCard {...s} />
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
        {/* Earnings Chart */}
        <div className="lg:col-span-2 card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-base font-semibold text-gray-900 dark:text-white">Earnings Overview</h2>
              <p className="text-xs text-gray-400 mt-0.5">Monthly earnings trend</p>
            </div>
            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
              <TrendingUp size={14} /> +24% vs last year
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={earningsChartData} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
              <defs>
                <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: isDark ? '#9ca3af' : '#6b7280' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: isDark ? '#9ca3af' : '#6b7280' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
              <Tooltip
                contentStyle={{ background: isDark ? '#1a1a2e' : '#fff', border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)'}`, borderRadius: 12, fontSize: 12 }}
                formatter={(val: number) => [`$${val.toLocaleString()}`, '']}
              />
              <Area type="monotone" dataKey="earnings" stroke="#10b981" strokeWidth={2.5} fill="url(#colorEarnings)" name="Earnings" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Category Pie */}
        <div className="card p-6">
          <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-1">Project Categories</h2>
          <p className="text-xs text-gray-400 mb-4">Distribution of your work</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={pieCategoryData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={4} dataKey="value">
                {pieCategoryData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(val: number) => [`${val}%`, '']} contentStyle={{ background: isDark ? '#1a1a2e' : '#fff', border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)'}`, borderRadius: 12, fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {pieCategoryData.map(item => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-600 dark:text-gray-400">{item.name}</span>
                </div>
                <span className="font-semibold text-gray-800 dark:text-gray-200">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Recommended Projects */}
        <div className="lg:col-span-2 card p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base font-semibold text-gray-900 dark:text-white">Recommended for You</h2>
            <Link to="/projects" className="text-xs text-brand-600 dark:text-brand-400 font-medium hover:underline flex items-center gap-1">
              Browse all <ArrowRight size={12} />
            </Link>
          </div>
          <div className="space-y-3">
            {recommendations.map(project => (
              <Link key={project.id} to={`/projects/${project.id}`} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-white/[0.04] transition-colors group">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-50 to-violet-50 dark:from-brand-900/30 dark:to-violet-900/30 flex items-center justify-center flex-shrink-0 text-lg">
                  {project.category === 'Web Development' ? '💻' : project.category === 'Mobile Apps' ? '📱' : '🎨'}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-800 dark:text-gray-200 truncate group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                    {project.title}
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-gray-400">{project.category}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600" />
                    <span className="text-xs text-gray-400">{project.proposalCount} proposals</span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-sm font-bold text-gray-900 dark:text-white">${project.budget.max.toLocaleString()}</div>
                  <div className="text-xs text-gray-400 capitalize">{project.budget.type}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Activity Timeline */}
        <div className="card p-6">
          <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-5">Activity Timeline</h2>
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-gray-100 dark:bg-white/[0.06]" />
            <div className="space-y-5">
              {timelineActivities.map(act => (
                <div key={act.id} className="flex gap-4 relative">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm flex-shrink-0 z-10 ${
                    act.type === 'success' ? 'bg-emerald-50 dark:bg-emerald-900/20' :
                    act.type === 'message' ? 'bg-brand-50 dark:bg-brand-900/20' :
                    'bg-amber-50 dark:bg-amber-900/20'
                  }`}>
                    {act.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-semibold text-gray-800 dark:text-gray-200">{act.title}</div>
                    <div className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 leading-relaxed">{act.desc}</div>
                    <div className="text-[10px] text-gray-400 mt-1 flex items-center gap-1">
                      <Clock size={9} /> {act.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};
