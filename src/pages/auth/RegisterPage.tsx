import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, ArrowRight, Zap, Mail, Lock, User, Check, Briefcase, Building2 } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { UserRole } from '../../types';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import clsx from 'clsx';

export const RegisterPage: React.FC = () => {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState<UserRole | null>(null);
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', confirmPassword: '', terms: false
  });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!role) return;
    setLoading(true);
    try {
      await register({ name: formData.name, email: formData.email, password: formData.password, role });
      navigate(role === 'client' ? '/client/dashboard' : '/freelancer/dashboard');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-50 dark:bg-surface-dark">
      {/* Left Panel */}
      <div className="hidden lg:flex flex-col justify-between w-[45%] bg-gradient-to-br from-violet-700 via-brand-700 to-brand-600 p-12 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="glow-orb w-80 h-80 bg-white top-[-20%] left-[-10%] opacity-10" />
          <div className="glow-orb w-64 h-64 bg-violet-400 bottom-[5%] right-[-5%] opacity-20" />
        </div>
        <div className="relative flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
            <Zap size={18} className="text-white" />
          </div>
          <span className="text-xl font-bold text-white">FreelanceHub</span>
        </div>

        <div className="relative space-y-8">
          {/* Step indicator */}
          <div className="flex gap-3">
            {[1, 2].map(s => (
              <div key={s} className={clsx(
                'flex items-center gap-2',
                step >= s ? 'text-white' : 'text-white/40'
              )}>
                <div className={clsx(
                  'w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all duration-300',
                  step > s ? 'bg-white border-white text-brand-700' :
                  step === s ? 'border-white text-white bg-white/20' :
                  'border-white/30 text-white/30'
                )}>
                  {step > s ? <Check size={12} /> : s}
                </div>
                <span className="text-sm font-medium hidden sm:block">
                  {s === 1 ? 'Choose Role' : 'Create Account'}
                </span>
                {s < 2 && <div className="w-8 h-px bg-white/30" />}
              </div>
            ))}
          </div>

          <div>
            <h2 className="text-4xl font-extrabold text-white leading-tight mb-4">
              {step === 1 ? 'How do you want\nto use FreelanceHub?' : 'You\'re almost there.'}
            </h2>
            <p className="text-white/70 text-base max-w-sm">
              {step === 1
                ? 'Join as a client to post projects, or join as a freelancer to find work.'
                : 'Create your account and start building your future today.'
              }
            </p>
          </div>

          <div className="space-y-3">
            {[
              { emoji: '🛡️', text: 'Secure, verified accounts' },
              { emoji: '⚡', text: 'Get started in 2 minutes' },
              { emoji: '🌍', text: 'Access global opportunities' },
            ].map(item => (
              <div key={item.text} className="flex items-center gap-3 text-white/80 text-sm">
                <span>{item.emoji}</span> {item.text}
              </div>
            ))}
          </div>
        </div>
        <p className="relative text-white/40 text-xs">Free to join · No hidden fees</p>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-violet-600 flex items-center justify-center">
              <Zap size={15} className="text-white" />
            </div>
            <span className="font-bold text-gray-900 dark:text-white">FreelanceHub</span>
          </div>

          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="mb-8">
                  <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-2">Join FreelanceHub</h1>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">Choose how you'll use the platform</p>
                </div>

                <div className="grid gap-4">
                  {[
                    {
                      r: 'client' as UserRole,
                      icon: <Building2 size={28} />,
                      title: 'I\'m a Client',
                      desc: 'Post projects and hire world-class freelancers',
                      color: 'from-brand-500 to-brand-600',
                      bg: 'hover:border-brand-400',
                    },
                    {
                      r: 'freelancer' as UserRole,
                      icon: <Briefcase size={28} />,
                      title: 'I\'m a Freelancer',
                      desc: 'Find exciting projects and grow your career',
                      color: 'from-emerald-500 to-teal-600',
                      bg: 'hover:border-emerald-400',
                    },
                  ].map(opt => (
                    <motion.button
                      key={opt.r}
                      onClick={() => setRole(opt.r)}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      className={clsx(
                        'relative flex items-center gap-5 p-5 rounded-2xl border-2 transition-all duration-200 text-left w-full',
                        role === opt.r
                          ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20'
                          : 'border-gray-200 dark:border-white/10 bg-white dark:bg-white/5',
                        opt.bg
                      )}
                    >
                      <div className={clsx('w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center text-white flex-shrink-0', opt.color)}>
                        {opt.icon}
                      </div>
                      <div>
                        <div className="font-bold text-gray-900 dark:text-white">{opt.title}</div>
                        <div className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{opt.desc}</div>
                      </div>
                      {role === opt.r && (
                        <div className="ml-auto w-6 h-6 rounded-full bg-brand-500 flex items-center justify-center flex-shrink-0">
                          <Check size={12} className="text-white" />
                        </div>
                      )}
                    </motion.button>
                  ))}
                </div>

                <Button
                  onClick={() => role && setStep(2)}
                  variant="gradient"
                  size="lg"
                  fullWidth
                  disabled={!role}
                  className="mt-6"
                >
                  Continue <ArrowRight size={15} />
                </Button>
              </motion.div>
            ) : (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="mb-8">
                  <button onClick={() => setStep(1)} className="text-sm text-brand-600 dark:text-brand-400 hover:underline mb-4 flex items-center gap-1">
                    ← Back
                  </button>
                  <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-2">
                    Create your account
                  </h1>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">
                    Joining as a <span className="font-semibold capitalize text-brand-600 dark:text-brand-400">{role}</span>
                  </p>
                </div>

                <form onSubmit={handleRegister} className="space-y-4">
                  <Input
                    label="Full Name"
                    type="text"
                    placeholder="John Smith"
                    value={formData.name}
                    onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                    required
                    leftIcon={<User size={16} />}
                    id="register-name"
                  />
                  <Input
                    label="Email Address"
                    type="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                    required
                    leftIcon={<Mail size={16} />}
                    id="register-email"
                  />
                  <Input
                    label="Password"
                    type={showPass ? 'text' : 'password'}
                    placeholder="Min. 8 characters"
                    value={formData.password}
                    onChange={e => setFormData(p => ({ ...p, password: e.target.value }))}
                    required
                    leftIcon={<Lock size={16} />}
                    rightIcon={
                      <button type="button" onClick={() => setShowPass(!showPass)}>
                        {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    }
                    id="register-password"
                  />
                  <Input
                    label="Confirm Password"
                    type="password"
                    placeholder="Repeat your password"
                    value={formData.confirmPassword}
                    onChange={e => setFormData(p => ({ ...p, confirmPassword: e.target.value }))}
                    required
                    leftIcon={<Lock size={16} />}
                    id="register-confirm-password"
                    error={formData.confirmPassword && formData.password !== formData.confirmPassword ? 'Passwords do not match' : undefined}
                  />

                  <label className="flex items-start gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      id="terms-checkbox"
                      checked={formData.terms}
                      onChange={e => setFormData(p => ({ ...p, terms: e.target.checked }))}
                      className="w-4 h-4 mt-0.5 rounded border-gray-300 text-brand-600 focus:ring-brand-500"
                      required
                    />
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      I agree to the{' '}
                      <span className="text-brand-600 dark:text-brand-400 font-medium">Terms of Service</span>
                      {' '}and{' '}
                      <span className="text-brand-600 dark:text-brand-400 font-medium">Privacy Policy</span>
                    </span>
                  </label>

                  <Button type="submit" variant="gradient" size="lg" fullWidth loading={loading}>
                    Create Account <ArrowRight size={15} />
                  </Button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-8">
            Already have an account?{' '}
            <Link to="/login" className="text-brand-600 dark:text-brand-400 font-semibold hover:underline">
              Sign in
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};
