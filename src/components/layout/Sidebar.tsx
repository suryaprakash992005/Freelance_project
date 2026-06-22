import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, FolderOpen, PlusCircle, FileText,
  MessageSquare, Settings, LogOut, ChevronLeft,
  ChevronRight, Briefcase, BarChart3, User, Zap
} from 'lucide-react';
import clsx from 'clsx';
import { useAuth } from '../../contexts/AuthContext';
import { Avatar } from '../ui/Avatar';

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
  badge?: number;
}

const clientNav: NavItem[] = [
  { label: 'Dashboard', path: '/client/dashboard', icon: <LayoutDashboard size={18} /> },
  { label: 'My Projects', path: '/projects', icon: <FolderOpen size={18} /> },
  { label: 'Create Project', path: '/client/create-project', icon: <PlusCircle size={18} /> },
  { label: 'Proposals', path: '/client/proposals', icon: <FileText size={18} />, badge: 3 },
  { label: 'Messages', path: '/messages', icon: <MessageSquare size={18} />, badge: 2 },
  { label: 'Analytics', path: '/analytics', icon: <BarChart3 size={18} /> },
  { label: 'Settings', path: '/settings', icon: <Settings size={18} /> },
];

const freelancerNav: NavItem[] = [
  { label: 'Dashboard', path: '/freelancer/dashboard', icon: <LayoutDashboard size={18} /> },
  { label: 'Find Projects', path: '/projects', icon: <Briefcase size={18} /> },
  { label: 'Applications', path: '/freelancer/applications', icon: <FileText size={18} /> },
  { label: 'Messages', path: '/messages', icon: <MessageSquare size={18} />, badge: 1 },
  { label: 'Analytics', path: '/analytics', icon: <BarChart3 size={18} /> },
  { label: 'Profile', path: '/profile/me', icon: <User size={18} /> },
  { label: 'Settings', path: '/settings', icon: <Settings size={18} /> },
];

export const Sidebar: React.FC<{ isMobile?: boolean; onClose?: () => void }> = ({
  isMobile = false,
  onClose,
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();
  const navItems = role === 'client' ? clientNav : freelancerNav;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <motion.aside
      animate={{ width: collapsed && !isMobile ? 72 : 260 }}
      transition={{ duration: 0.25, ease: 'easeInOut' }}
      className={clsx(
        'relative flex flex-col h-full bg-white dark:bg-surface-dark-2 border-r border-gray-100 dark:border-white/[0.06] overflow-hidden',
        isMobile && 'w-[260px]'
      )}
    >
      {/* Logo */}
      <div className={clsx(
        'flex items-center gap-3 px-4 py-5 border-b border-gray-100 dark:border-white/[0.06]',
        collapsed && !isMobile ? 'justify-center' : 'justify-between'
      )}>
        {(!collapsed || isMobile) && (
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-violet-600 flex items-center justify-center flex-shrink-0">
              <Zap size={16} className="text-white" />
            </div>
            <span className="text-base font-bold text-gray-900 dark:text-white tracking-tight">FreelanceHub</span>
          </div>
        )}
        {collapsed && !isMobile && (
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-violet-600 flex items-center justify-center">
            <Zap size={16} className="text-white" />
          </div>
        )}
        {!isMobile && (
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="btn-ghost btn p-1 rounded-lg flex-shrink-0"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        )}
        {isMobile && onClose && (
          <button onClick={onClose} className="btn-ghost btn p-1 rounded-lg">
            <ChevronLeft size={16} />
          </button>
        )}
      </div>

      {/* Role Badge */}
      {(!collapsed || isMobile) && (
        <div className="px-4 pt-4">
          <div className={clsx(
            'flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider',
            role === 'client'
              ? 'bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400'
              : 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400'
          )}>
            <span className={clsx('w-1.5 h-1.5 rounded-full', role === 'client' ? 'bg-brand-500' : 'bg-emerald-500')} />
            {role === 'client' ? 'Client View' : 'Freelancer View'}
          </div>
        </div>
      )}

      {/* Nav Items */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1 hide-scrollbar">
        {navItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={isMobile ? onClose : undefined}
            className={({ isActive }) =>
              clsx(isActive ? 'nav-item-active' : 'nav-item', 'relative')
            }
          >
            <span className="flex-shrink-0">{item.icon}</span>
            <AnimatePresence>
              {(!collapsed || isMobile) && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex-1 truncate"
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
            {item.badge && (!collapsed || isMobile) && (
              <span className="ml-auto flex-shrink-0 w-5 h-5 rounded-full bg-brand-500 text-white text-[10px] font-bold flex items-center justify-center">
                {item.badge}
              </span>
            )}
            {item.badge && collapsed && !isMobile && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-brand-500" />
            )}
          </NavLink>
        ))}
      </nav>

      {/* User Section */}
      <div className={clsx(
        'px-3 py-4 border-t border-gray-100 dark:border-white/[0.06]',
      )}>
        {(!collapsed || isMobile) ? (
          <div className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
            <Avatar src={user?.avatar} name={user?.name || 'User'} size="sm" online />
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-gray-800 dark:text-white truncate">{user?.name}</div>
              <div className="text-xs text-gray-400 truncate">{user?.email}</div>
            </div>
            <button
              onClick={handleLogout}
              className="btn-ghost btn p-1.5 rounded-lg text-gray-400 hover:text-rose-500"
              title="Logout"
            >
              <LogOut size={15} />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <Avatar src={user?.avatar} name={user?.name || 'U'} size="sm" online />
            <button
              onClick={handleLogout}
              className="btn-ghost btn p-1.5 rounded-lg"
              title="Logout"
            >
              <LogOut size={15} />
            </button>
          </div>
        )}
      </div>
    </motion.aside>
  );
};
