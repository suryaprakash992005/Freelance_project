import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, ArrowRight, Zap, Mail, Lock, Chrome } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { UserRole } from '../../types';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('demo@freelancehub.com');
  const [password, setPassword] = useState('password');
  const [role, setRole] = useState<UserRole>('client');
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(email, password, role);
      navigate(role === 'client' ? '/client/dashboard' : '/freelancer/dashboard');
    } catch {
      setError('Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-50 dark:bg-surface-dark">
      {/* Left Panel – Illustration */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 bg-gradient-to-br from-brand-600 via-brand-700 to-violet-800 p-12 relative overflow-hidden">
        {/* BG decoration */}
        <div className="absolute inset-0">
          <div className="glow-orb w-96 h-96 bg-white top-[-20%] right-[-20%] opacity-10" />
          <div className="glow-orb w-64 h-64 bg-violet-400 bottom-[10%] left-[-10%] opacity-20" />
          <div className="absolute inset-0 opacity-[0.06]"
            style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)', backgroundSize: '30px 30px' }}
          />
        </div>

        {/* Logo */}
        <div className="relative flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
            <Zap size={18} className="text-white" />
          </div>
          <span className="text-xl font-bold text-white">FreelanceHub</span>
        </div>

        {/* Central content */}
        <div className="relative space-y-8">
          <div>
            <h2 className="text-4xl font-extrabold text-white leading-tight mb-4">
              Your next big<br />project starts here.
            </h2>
            <p className="text-white/70 text-base leading-relaxed max-w-sm">
              Join 185,000+ freelancers and 68,000+ companies building the future together.
            </p>
          </div>
          {/* Feature List */}
          <div className="space-y-4">
            {[
              '✅  Post projects and receive proposals in hours',
              '✅  Secure milestone-based payments',
              '✅  Real-time messaging & collaboration',
              '✅  Global talent from 150+ countries',
            ].map(item => (
              <div key={item} className="flex items-center gap-3 text-white/80 text-sm">{item}</div>
            ))}
          </div>
          {/* Social proof */}
          <div className="flex items-center gap-4 bg-white/10 backdrop-blur rounded-2xl p-4">
            <div className="text-3xl font-extrabold text-white">4.97</div>
            <div>
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map(i => <span key={i} className="text-amber-400 text-sm">★</span>)}
              </div>
              <div className="text-white/70 text-xs">Average rating from 2.4M+ completed projects</div>
            </div>
          </div>
        </div>

        <p className="relative text-white/40 text-xs">© 2026 FreelanceHub · Connect. Collaborate. Create Success.</p>
      </div>

      {/* Right Panel – Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md"
        >
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-violet-600 flex items-center justify-center">
              <Zap size={15} className="text-white" />
            </div>
            <span className="font-bold text-gray-900 dark:text-white">FreelanceHub</span>
          </div>

          <div className="mb-8">
            <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-2">Welcome back 👋</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Sign in to your FreelanceHub account</p>
          </div>

          {/* Role Selector */}
          <div className="flex bg-gray-100 dark:bg-white/10 rounded-xl p-1 mb-6">
            {(['client', 'freelancer'] as UserRole[]).map(r => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`flex-1 py-2 rounded-lg text-sm font-semibold capitalize transition-all duration-200 ${
                  role === r
                    ? 'bg-white dark:bg-white/20 text-gray-900 dark:text-white shadow-sm'
                    : 'text-gray-500 dark:text-gray-400'
                }`}
              >
                {r === 'client' ? '🏢 Client' : '👨‍💻 Freelancer'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email Address"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@company.com"
              required
              leftIcon={<Mail size={16} />}
              id="login-email"
            />
            <Input
              label="Password"
              type={showPass ? 'text' : 'password'}
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Your password"
              required
              leftIcon={<Lock size={16} />}
              rightIcon={
                <button type="button" onClick={() => setShowPass(!showPass)}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              }
              id="login-password"
            />

            {error && (
              <div className="px-4 py-3 bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800 rounded-xl text-rose-600 dark:text-rose-400 text-sm">
                {error}
              </div>
            )}

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  id="remember-me"
                  checked={remember}
                  onChange={e => setRemember(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500"
                />
                <span className="text-sm text-gray-600 dark:text-gray-400">Remember me</span>
              </label>
              <button type="button" className="text-sm text-brand-600 dark:text-brand-400 font-medium hover:underline">
                Forgot password?
              </button>
            </div>

            <Button type="submit" variant="gradient" size="lg" fullWidth loading={loading}>
              Sign In <ArrowRight size={15} />
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full divider" />
              </div>
              <div className="relative flex justify-center text-xs text-gray-400 bg-gray-50 dark:bg-surface-dark px-2">
                or continue with
              </div>
            </div>

            <button
              type="button"
              className="btn btn-outline btn-lg w-full"
            >
              <Chrome size={18} className="text-[#4285F4]" />
              Continue with Google
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-8">
            Don't have an account?{' '}
            <Link to="/register" className="text-brand-600 dark:text-brand-400 font-semibold hover:underline">
              Sign up free
            </Link>
          </p>

          <p className="text-center text-xs text-gray-400 mt-4">
            Demo: Use any email/password to log in
          </p>
        </motion.div>
      </div>
    </div>
  );
};
