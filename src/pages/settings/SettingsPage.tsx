import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  User, Bell, Shield, CreditCard, Check, Save, Eye, EyeOff,
  Mail, MapPin, DollarSign, Smartphone, Key, Lock
} from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Button } from '../../components/ui/Button';
import { Input, Textarea, Select } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { useAuth } from '../../contexts/AuthContext';

export const SettingsPage: React.FC = () => {
  const { user, role } = useAuth();
  
  const [activeTab, setActiveTab] = useState<'profile' | 'notifications' | 'billing' | 'security'>('profile');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Form states
  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    location: user?.location || 'San Francisco, CA',
    bio: user?.bio || 'Senior developer passionate about React, TypeScript, and premium UI styling.',
    hourlyRate: 95,
  });

  const [notifForm, setNotifForm] = useState({
    proposals: true,
    messages: true,
    payments: true,
    marketing: false,
  });

  const [passwordForm, setPasswordForm] = useState({
    current: '',
    new: '',
    confirm: '',
  });

  const [showPassword, setShowPassword] = useState<Record<string, boolean>>({});

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveSuccess(false);

    // Mock network save
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSaving(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const togglePasswordVisibility = (field: string) => {
    setShowPassword(prev => ({ ...prev, [field]: !prev[field] }));
  };

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="section-title">Settings</h1>
        <p className="section-subtitle mt-1">Configure your personal preferences, security access, and billing options.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Left Side Tab Navigation */}
        <div className="md:col-span-1 flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-x-visible pb-4 md:pb-0 scrollbar-none">
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
              activeTab === 'profile'
                ? 'bg-brand-50 dark:bg-brand-900/10 text-brand-600 dark:text-brand-400 border border-brand-100 dark:border-brand-900/20'
                : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            <User size={16} /> Profile Details
          </button>
          <button
            onClick={() => setActiveTab('notifications')}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
              activeTab === 'notifications'
                ? 'bg-brand-50 dark:bg-brand-900/10 text-brand-600 dark:text-brand-400 border border-brand-100 dark:border-brand-900/20'
                : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            <Bell size={16} /> Notifications
          </button>
          {role === 'freelancer' && (
            <button
              onClick={() => setActiveTab('billing')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
                activeTab === 'billing'
                  ? 'bg-brand-50 dark:bg-brand-900/10 text-brand-600 dark:text-brand-400 border border-brand-100 dark:border-brand-900/20'
                  : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <CreditCard size={16} /> Escrow & Billing
            </button>
          )}
          <button
            onClick={() => setActiveTab('security')}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
              activeTab === 'security'
                ? 'bg-brand-50 dark:bg-brand-900/10 text-brand-600 dark:text-brand-400 border border-brand-100 dark:border-brand-900/20'
                : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            <Shield size={16} /> Login & Security
          </button>
        </div>

        {/* Right Side Settings Forms */}
        <div className="md:col-span-3">
          <div className="card p-6 relative overflow-hidden">
            <form onSubmit={handleSave} className="space-y-6">
              {activeTab === 'profile' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="text-base font-bold text-gray-900 dark:text-white mb-1">Profile Details</h2>
                    <p className="text-xs text-gray-400">Update your public representation details, location, and bio statement.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Full Name"
                      value={profileForm.name}
                      onChange={e => setProfileForm(prev => ({ ...prev, name: e.target.value }))}
                      required
                    />
                    <Input
                      label="Email Address"
                      type="email"
                      value={profileForm.email}
                      onChange={e => setProfileForm(prev => ({ ...prev, email: e.target.value }))}
                      required
                      leftIcon={<Mail size={14} />}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Location / Timezone"
                      value={profileForm.location}
                      onChange={e => setProfileForm(prev => ({ ...prev, location: e.target.value }))}
                      leftIcon={<MapPin size={14} />}
                    />
                    {role === 'freelancer' && (
                      <Input
                        label="Target Hourly Rate ($/hr)"
                        type="number"
                        value={profileForm.hourlyRate}
                        onChange={e => setProfileForm(prev => ({ ...prev, hourlyRate: Number(e.target.value) }))}
                        leftIcon={<DollarSign size={14} />}
                      />
                    )}
                  </div>

                  <Textarea
                    label="Public Biography"
                    value={profileForm.bio}
                    onChange={e => setProfileForm(prev => ({ ...prev, bio: e.target.value }))}
                  />
                </motion.div>
              )}

              {activeTab === 'notifications' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="text-base font-bold text-gray-900 dark:text-white mb-1">Notification Preferences</h2>
                    <p className="text-xs text-gray-400">Manage when and where you would like to receive updates.</p>
                  </div>

                  <div className="space-y-4">
                    <label className="flex items-start gap-3.5 p-4 rounded-xl border border-gray-150 dark:border-white/5 bg-gray-50/50 dark:bg-white/[0.01] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notifForm.proposals}
                        onChange={e => setNotifForm(prev => ({ ...prev, proposals: e.target.checked }))}
                        className="mt-1 w-4 h-4 text-brand-600 rounded bg-gray-100 border-gray-300 dark:bg-white/5 focus:ring-brand-500"
                      />
                      <div>
                        <span className="block text-sm font-semibold text-gray-900 dark:text-white">Escrow & Proposals Alerts</span>
                        <span className="text-[11px] text-gray-400">Receive notifications when bids are created, accepted, or payment statuses update.</span>
                      </div>
                    </label>

                    <label className="flex items-start gap-3.5 p-4 rounded-xl border border-gray-150 dark:border-white/5 bg-gray-50/50 dark:bg-white/[0.01] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notifForm.messages}
                        onChange={e => setNotifForm(prev => ({ ...prev, messages: e.target.checked }))}
                        className="mt-1 w-4 h-4 text-brand-600 rounded bg-gray-100 border-gray-300 dark:bg-white/5 focus:ring-brand-500"
                      />
                      <div>
                        <span className="block text-sm font-semibold text-gray-900 dark:text-white">Direct Chat Notifications</span>
                        <span className="text-[11px] text-gray-400">Get push notifications instantly upon receiving client or freelancer direct messages.</span>
                      </div>
                    </label>

                    <label className="flex items-start gap-3.5 p-4 rounded-xl border border-gray-150 dark:border-white/5 bg-gray-50/50 dark:bg-white/[0.01] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notifForm.payments}
                        onChange={e => setNotifForm(prev => ({ ...prev, payments: e.target.checked }))}
                        className="mt-1 w-4 h-4 text-brand-600 rounded bg-gray-100 border-gray-300 dark:bg-white/5 focus:ring-brand-500"
                      />
                      <div>
                        <span className="block text-sm font-semibold text-gray-900 dark:text-white">Payout Releases</span>
                        <span className="text-[11px] text-gray-400">Email notifications showing credit card charges or deposit bank transfers.</span>
                      </div>
                    </label>
                  </div>
                </motion.div>
              )}

              {activeTab === 'billing' && role === 'freelancer' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="text-base font-bold text-gray-900 dark:text-white mb-1">Billing & Bank Withdrawals</h2>
                    <p className="text-xs text-gray-400">Configure payment integrations, escrow wallets, or bank transfer routing.</p>
                  </div>

                  <div className="bg-gray-50/50 dark:bg-white/[0.01] p-5 rounded-2xl border border-gray-100 dark:border-white/5 space-y-4">
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Connected Accounts</h3>
                    <div className="flex items-center justify-between p-3.5 bg-white dark:bg-surface-dark-2 border border-gray-100 dark:border-white/5 rounded-xl text-sm">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-500">
                          <CreditCard size={20} />
                        </div>
                        <div>
                          <span className="font-bold text-gray-800 dark:text-white block">Bank account ending in 4242</span>
                          <span className="text-[11px] text-gray-450 block">Stripe Connect payouts active</span>
                        </div>
                      </div>
                      <Badge variant="success">Connected</Badge>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'security' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="text-base font-bold text-gray-900 dark:text-white mb-1">Login & Security</h2>
                    <p className="text-xs text-gray-400">Change your system password and secure credentials.</p>
                  </div>

                  <div className="space-y-4 max-w-md">
                    <Input
                      label="Current Password"
                      type={showPassword.curr ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={passwordForm.current}
                      onChange={e => setPasswordForm(prev => ({ ...prev, current: e.target.value }))}
                      rightIcon={
                        <button type="button" onClick={() => togglePasswordVisibility('curr')} className="hover:text-gray-600">
                          {showPassword.curr ? <EyeOff size={14} /> : <Eye size={14} />}
                        </button>
                      }
                      leftIcon={<Lock size={14} />}
                    />
                    <Input
                      label="New Password"
                      type={showPassword.new ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={passwordForm.new}
                      onChange={e => setPasswordForm(prev => ({ ...prev, new: e.target.value }))}
                      rightIcon={
                        <button type="button" onClick={() => togglePasswordVisibility('new')} className="hover:text-gray-600">
                          {showPassword.new ? <EyeOff size={14} /> : <Eye size={14} />}
                        </button>
                      }
                      leftIcon={<Key size={14} />}
                    />
                    <Input
                      label="Confirm Password"
                      type={showPassword.conf ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={passwordForm.confirm}
                      onChange={e => setPasswordForm(prev => ({ ...prev, confirm: e.target.value }))}
                      rightIcon={
                        <button type="button" onClick={() => togglePasswordVisibility('conf')} className="hover:text-gray-600">
                          {showPassword.conf ? <EyeOff size={14} /> : <Eye size={14} />}
                        </button>
                      }
                      leftIcon={<Key size={14} />}
                    />
                  </div>
                </motion.div>
              )}

              {/* Form Action Footer */}
              <div className="pt-4 border-t border-gray-100 dark:border-white/[0.06] flex items-center justify-between">
                <div>
                  {saveSuccess && (
                    <span className="text-xs text-emerald-500 font-semibold flex items-center gap-1">
                      <Check size={14} /> Changes saved successfully!
                    </span>
                  )}
                </div>
                <Button
                  type="submit"
                  variant="primary"
                  loading={isSaving}
                  leftIcon={<Save size={14} />}
                >
                  Save Settings
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};
