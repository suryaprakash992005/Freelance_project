import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bell, Search, Menu, Sun, Moon, ChevronDown,
  Settings, User, LogOut, Check, Briefcase
} from 'lucide-react';
import clsx from 'clsx';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';
import { Avatar } from '../ui/Avatar';
import { mockNotifications } from '../../data/mockData';

interface NavbarProps {
  onMenuClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onMenuClick }) => {
  const { isDark, toggleTheme } = useTheme();
  const { user, role, logout, switchRole } = useAuth();
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const unreadCount = mockNotifications.filter(n => !n.isRead).length;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setShowNotifications(false);
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setShowProfile(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <header className="sticky top-0 z-40 h-16 bg-white/80 dark:bg-surface-dark-2/80 backdrop-blur-md border-b border-gray-100 dark:border-white/[0.06] flex items-center px-4 gap-4">
      {/* Mobile Menu Button */}
      <button
        onClick={onMenuClick}
        className="lg:hidden btn-ghost btn p-2 rounded-xl"
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      {/* Search Bar */}
      <div className={clsx(
        'flex-1 max-w-xl relative transition-all duration-200',
        searchFocused ? 'max-w-2xl' : 'max-w-xl'
      )}>
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="search"
          placeholder="Search projects, freelancers, skills..."
          className="input pl-9 pr-4 py-2 h-9 text-sm"
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          aria-label="Search"
        />
      </div>

      <div className="flex items-center gap-2 ml-auto">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="btn-ghost btn p-2.5 rounded-xl"
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={isDark ? 'dark' : 'light'}
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.2 }}
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </motion.div>
          </AnimatePresence>
        </button>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="btn-ghost btn p-2.5 rounded-xl relative"
            aria-label="Notifications"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 border-2 border-white dark:border-surface-dark-2" />
            )}
          </button>

          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-full mt-2 w-80 card p-0 overflow-hidden"
              >
                <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-white/[0.06]">
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Notifications</h3>
                  <span className="badge-primary badge text-[10px]">{unreadCount} new</span>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {mockNotifications.slice(0, 5).map(notif => (
                    <div
                      key={notif.id}
                      className={clsx(
                        'flex gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer',
                        !notif.isRead && 'bg-brand-50/50 dark:bg-brand-900/10'
                      )}
                    >
                      <div className={clsx(
                        'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm',
                        notif.type === 'proposal' ? 'bg-brand-100 text-brand-600' :
                        notif.type === 'message' ? 'bg-emerald-100 text-emerald-600' :
                        notif.type === 'payment' ? 'bg-amber-100 text-amber-600' : 'bg-gray-100 text-gray-600'
                      )}>
                        {notif.type === 'proposal' ? '📄' : notif.type === 'message' ? '💬' : notif.type === 'payment' ? '💰' : '🔔'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-medium text-gray-800 dark:text-gray-200">{notif.title}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 truncate">{notif.description}</div>
                        <div className="text-[10px] text-gray-400 mt-0.5">{new Date(notif.createdAt).toLocaleDateString()}</div>
                      </div>
                      {!notif.isRead && <div className="w-2 h-2 rounded-full bg-brand-500 flex-shrink-0 mt-1" />}
                    </div>
                  ))}
                </div>
                <div className="px-4 py-3 border-t border-gray-100 dark:border-white/[0.06]">
                  <button className="w-full text-center text-xs text-brand-600 dark:text-brand-400 font-medium hover:underline">
                    View all notifications
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile Dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setShowProfile(!showProfile)}
            className="flex items-center gap-2 px-2 py-1.5 rounded-xl hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
            aria-label="User menu"
          >
            <Avatar src={user?.avatar} name={user?.name || 'User'} size="sm" online />
            <div className="hidden sm:block text-left">
              <div className="text-sm font-medium text-gray-800 dark:text-white leading-tight">{user?.name?.split(' ')[0]}</div>
              <div className="text-xs text-gray-400 leading-tight capitalize">{role}</div>
            </div>
            <ChevronDown size={14} className="text-gray-400 hidden sm:block" />
          </button>

          <AnimatePresence>
            {showProfile && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-full mt-2 w-56 card p-0 overflow-hidden"
              >
                <div className="px-4 py-3 border-b border-gray-100 dark:border-white/[0.06]">
                  <div className="text-sm font-semibold text-gray-900 dark:text-white">{user?.name}</div>
                  <div className="text-xs text-gray-400">{user?.email}</div>
                </div>
                <div className="py-1">
                  <button
                    onClick={() => { navigate('/profile/me'); setShowProfile(false); }}
                    className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
                  >
                    <User size={15} /> My Profile
                  </button>
                  <button
                    onClick={() => { navigate('/settings'); setShowProfile(false); }}
                    className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
                  >
                    <Settings size={15} /> Settings
                  </button>
                  <div className="divider my-1" />
                  <div className="px-4 py-2">
                    <div className="text-xs text-gray-400 mb-2">Switch Role</div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => { switchRole('client'); navigate('/client/dashboard'); setShowProfile(false); }}
                        className={clsx(
                          'flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg text-xs font-medium transition-colors',
                          role === 'client'
                            ? 'bg-brand-600 text-white'
                            : 'bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-400'
                        )}
                      >
                        {role === 'client' && <Check size={10} />} Client
                      </button>
                      <button
                        onClick={() => { switchRole('freelancer'); navigate('/freelancer/dashboard'); setShowProfile(false); }}
                        className={clsx(
                          'flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg text-xs font-semibold transition-colors',
                          role === 'freelancer'
                            ? 'bg-emerald-600 text-white'
                            : 'bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-400'
                        )}
                      >
                        {role === 'freelancer' && <Check size={10} />} <Briefcase size={10} /> Freelancer
                      </button>
                    </div>
                  </div>
                  <div className="divider my-1" />
                  <button
                    onClick={() => { logout(); navigate('/login'); }}
                    className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-colors"
                  >
                    <LogOut size={15} /> Sign Out
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};
