import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Search, ArrowRight, Star, CheckCircle, Zap, Globe2,
  Shield, TrendingUp, Play, ChevronRight, Users, Briefcase,
  Code2, Smartphone, Palette, PenTool, Lock, BarChart2
} from 'lucide-react';
import { mockFreelancers, testimonials, mockProjects } from '../../data/mockData';
import { FreelancerCard } from '../../components/shared/FreelancerCard';
import { ProjectCard } from '../../components/shared/ProjectCard';
import { Avatar } from '../../components/ui/Avatar';
import { useTheme } from '../../contexts/ThemeContext';
import clsx from 'clsx';

const stats = [
  { label: 'Active Projects', value: '24,891', icon: <Briefcase size={20} />, color: 'text-brand-500' },
  { label: 'Expert Freelancers', value: '185,000+', icon: <Users size={20} />, color: 'text-violet-500' },
  { label: 'Happy Clients', value: '68,400+', icon: <Star size={20} />, color: 'text-amber-500' },
  { label: 'Projects Completed', value: '2.4M+', icon: <CheckCircle size={20} />, color: 'text-emerald-500' },
];

const categories = [
  { name: 'Web Development', icon: <Code2 size={22} />, count: '4,821', gradient: 'from-indigo-500 to-blue-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20' },
  { name: 'Mobile Apps', icon: <Smartphone size={22} />, count: '2,341', gradient: 'from-violet-500 to-purple-600', bg: 'bg-violet-50 dark:bg-violet-900/20' },
  { name: 'UI/UX Design', icon: <Palette size={22} />, count: '3,156', gradient: 'from-pink-500 to-rose-600', bg: 'bg-pink-50 dark:bg-pink-900/20' },
  { name: 'Content Writing', icon: <PenTool size={22} />, count: '1,893', gradient: 'from-amber-500 to-orange-600', bg: 'bg-amber-50 dark:bg-amber-900/20' },
  { name: 'Cyber Security', icon: <Lock size={22} />, count: '987', gradient: 'from-emerald-500 to-teal-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
  { name: 'Digital Marketing', icon: <BarChart2 size={22} />, count: '2,104', gradient: 'from-blue-500 to-cyan-600', bg: 'bg-blue-50 dark:bg-blue-900/20' },
];

const features = [
  { icon: <Shield size={20} />, title: 'Secure Payments', desc: 'Milestone-based escrow payments protect both clients and freelancers.', color: 'text-brand-500 bg-brand-50 dark:bg-brand-900/20' },
  { icon: <Zap size={20} />, title: 'Lightning Fast Hiring', desc: 'Post a project and receive qualified proposals within hours, not days.', color: 'text-amber-500 bg-amber-50 dark:bg-amber-900/20' },
  { icon: <Globe2 size={20} />, title: 'Global Talent Pool', desc: 'Access 185,000+ verified experts across 150+ countries worldwide.', color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20' },
  { icon: <TrendingUp size={20} />, title: 'Success Guarantee', desc: 'Not satisfied? Get a full refund. We stand behind every project.', color: 'text-violet-500 bg-violet-50 dark:bg-violet-900/20' },
];

export const LandingPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'projects' | 'freelancers'>('projects');
  const { isDark } = useTheme();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-white dark:bg-surface-dark overflow-x-hidden">
      {/* ===== NAVBAR ===== */}
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-surface-dark/80 backdrop-blur-md border-b border-gray-100 dark:border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-violet-600 flex items-center justify-center">
              <Zap size={16} className="text-white" />
            </div>
            <span className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">FreelanceHub</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm text-gray-600 dark:text-gray-400">
            <Link to="/projects" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors font-medium">Find Work</Link>
            <Link to="/projects" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors font-medium">Find Talent</Link>
            <span className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors cursor-pointer font-medium">Enterprise</span>
            <span className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors cursor-pointer font-medium">Pricing</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="btn btn-outline btn-sm hidden sm:flex">Sign In</Link>
            <Link to="/register" className="btn btn-gradient btn-sm">
              Get Started <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-hero-gradient dark:bg-none dark:bg-surface-dark min-h-[85vh] flex items-center">
        {/* Animated background orbs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="glow-orb w-96 h-96 bg-brand-500 top-[-10%] right-[-5%] animate-float" />
          <div className="glow-orb w-72 h-72 bg-violet-500 bottom-[-5%] left-[10%] animate-float" style={{ animationDelay: '2s' }} />
          <div className="glow-orb w-48 h-48 bg-pink-500 top-[40%] left-[-5%] animate-float" style={{ animationDelay: '4s' }} />
          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
            style={{ backgroundImage: 'linear-gradient(rgba(99,102,241,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.5) 1px, transparent 1px)', backgroundSize: '40px 40px' }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-32">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto text-center"
          >
            {/* Eyebrow */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-600/10 dark:bg-brand-500/20 border border-brand-200 dark:border-brand-500/30 text-brand-700 dark:text-brand-300 text-sm font-medium mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-pulse" />
              🚀 Trusted by 68,000+ companies worldwide
            </motion.div>

            {/* Headline */}
            <motion.h1 variants={itemVariants} className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-white dark:text-white leading-[1.08] tracking-tight mb-6 text-balance">
              Hire World-Class{' '}
              <span className="relative">
                <span className="text-gradient">Freelancers</span>
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                  <path d="M2 10C50 4 120 2 298 6" stroke="url(#heroGrad)" strokeWidth="3" strokeLinecap="round" />
                  <defs>
                    <linearGradient id="heroGrad" x1="0" y1="0" x2="300" y2="0" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#6366f1" /><stop offset="1" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
              {' '}Instantly
            </motion.h1>

            <motion.p variants={itemVariants} className="text-lg sm:text-xl text-gray-300 dark:text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed text-balance">
              Connect with top-tier talent from around the world. Post a project, receive proposals in hours, and ship your product faster.
            </motion.p>

            {/* Search Bar */}
            <motion.div variants={itemVariants} className="relative max-w-2xl mx-auto mb-8">
              <div className="flex gap-2 p-2 bg-white dark:bg-surface-dark-2 rounded-2xl shadow-premium border border-gray-100 dark:border-white/[0.08]">
                <div className="flex-1 flex items-center gap-2 pl-3">
                  <Search size={18} className="text-gray-400 flex-shrink-0" />
                  <input
                    type="text"
                    placeholder="Search for skills, projects, or freelancers..."
                    className="flex-1 bg-transparent text-gray-800 dark:text-white placeholder-gray-400 outline-none text-sm"
                    aria-label="Search projects and freelancers"
                  />
                </div>
                <button className="btn btn-gradient btn-md hidden sm:flex">
                  Search <ArrowRight size={15} />
                </button>
                <button className="btn btn-gradient btn-md sm:hidden flex">
                  <Search size={15} />
                </button>
              </div>
              <div className="flex flex-wrap gap-2 mt-3 justify-center">
                {['React Developer', 'UI Designer', 'Mobile App', 'Security Audit'].map(tag => (
                  <button key={tag} className="px-3 py-1 rounded-full bg-white/10 dark:bg-white/10 hover:bg-white/20 text-white/80 dark:text-white/80 text-xs font-medium transition-colors border border-white/10">
                    {tag}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/register" className="btn btn-gradient btn-xl">
                Post a Project Free <ArrowRight size={16} />
              </Link>
              <Link to="/projects" className="btn btn-xl bg-white/10 dark:bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-sm">
                <Play size={16} /> Browse Projects
              </Link>
            </motion.div>
          </motion.div>

          {/* Social Proof Avatars */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-16 flex flex-col items-center gap-4"
          >
            <div className="flex items-center gap-3">
              <div className="flex -space-x-3">
                {mockFreelancers.slice(0, 5).map((f: any, i: number) => (
                  <div key={f.id} className="relative" style={{ zIndex: 5 - i }}>
                    <Avatar src={f.avatar} name={f.name} size="sm" className="ring-2 ring-white dark:ring-surface-dark" />
                  </div>
                ))}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} size={12} className="fill-amber-400 text-amber-400" />)}
                </div>
                <div className="text-white/70 dark:text-white/70 text-xs">4.97 avg rating from 185K+ freelancers</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="py-16 bg-white dark:bg-surface-dark-2 border-y border-gray-100 dark:border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className={clsx('inline-flex items-center justify-center w-10 h-10 rounded-xl mb-3', stat.color, 'bg-current/10')}>
                  <span className={stat.color}>{stat.icon}</span>
                </div>
                <div className="text-3xl font-extrabold text-gray-900 dark:text-white">{stat.value}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CATEGORIES ===== */}
      <section className="py-20 bg-gray-50 dark:bg-surface-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="badge-primary badge text-xs mb-3">Popular Categories</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
              Find the perfect expertise<br />for your next project
            </h2>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                className="card p-4 text-center cursor-pointer hover:shadow-card-hover transition-all duration-300 group"
              >
                <div className={clsx(
                  'w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3 transition-all duration-300',
                  cat.bg,
                  'group-hover:scale-110'
                )}>
                  <span className={`bg-gradient-to-br ${cat.gradient} bg-clip-text text-transparent`}>
                    {cat.icon}
                  </span>
                </div>
                <div className="text-xs font-semibold text-gray-800 dark:text-gray-200 leading-tight">{cat.name}</div>
                <div className="text-[10px] text-gray-400 mt-1">{cat.count} projects</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED PROJECTS & FREELANCERS ===== */}
      <section className="py-20 bg-white dark:bg-surface-dark-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Tab Toggle */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">
                {activeTab === 'projects' ? 'Featured Projects' : 'Top Freelancers'}
              </h2>
              <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">
                {activeTab === 'projects' ? 'Hand-picked opportunities ready for proposals' : 'Verified experts with proven track records'}
              </p>
            </div>
            <div className="flex bg-gray-100 dark:bg-white/10 rounded-xl p-1 w-fit">
              {(['projects', 'freelancers'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={clsx(
                    'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 capitalize',
                    activeTab === tab
                      ? 'bg-white dark:bg-white/20 text-gray-900 dark:text-white shadow-sm'
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {activeTab === 'projects' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {mockProjects.filter((p: any) => p.isFeatured || p.isUrgent).slice(0, 6).map((p: any, i: number) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <ProjectCard project={p} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {mockFreelancers.slice(0, 6).map((f: any, i: number) => (
                <motion.div
                  key={f.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <FreelancerCard freelancer={f} />
                </motion.div>
              ))}
            </div>
          )}

          <div className="text-center mt-10">
            <Link
              to={activeTab === 'projects' ? '/projects' : '/projects'}
              className="btn btn-outline btn-lg"
            >
              View All {activeTab === 'projects' ? 'Projects' : 'Freelancers'}
              <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="py-20 bg-gray-50 dark:bg-surface-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
              Why top teams choose FreelanceHub
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
              Built for the world's most ambitious teams and talented freelancers.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card p-6 text-center hover:shadow-card-hover transition-all duration-300"
              >
                <div className={clsx('w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4', f.color)}>
                  {f.icon}
                </div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-20 bg-white dark:bg-surface-dark-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
              Loved by thousands of users
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t: any, i: number) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card p-6 flex flex-col gap-4 relative overflow-hidden"
              >
                <div className="absolute top-4 right-4 text-5xl leading-none text-gray-100 dark:text-white/5 font-serif">"</div>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} size={14} className="fill-amber-400 text-amber-400" />)}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed italic">"{t.text}"</p>
                <div className="flex items-center gap-3 mt-auto">
                  <Avatar src={t.avatar} name={t.name} size="md" />
                  <div>
                    <div className="text-sm font-semibold text-gray-900 dark:text-white">{t.name}</div>
                    <div className="text-xs text-gray-400">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section className="py-20 bg-gradient-to-r from-brand-600 via-brand-700 to-violet-700 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="glow-orb w-96 h-96 bg-white top-[-50%] right-[-10%] opacity-10" />
          <div className="glow-orb w-64 h-64 bg-white bottom-[-30%] left-[5%] opacity-10" />
        </div>
        <div className="relative max-w-3xl mx-auto text-center px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-6 tracking-tight">
              Ready to build something<br />extraordinary?
            </h2>
            <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto">
              Join 185,000+ freelancers and 68,000+ companies already using FreelanceHub.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register" className="btn btn-xl bg-white text-brand-700 hover:bg-gray-50 font-bold shadow-glow-lg">
                Start for Free — It's Free <ArrowRight size={16} />
              </Link>
              <Link to="/projects" className="btn btn-xl bg-white/10 text-white border border-white/30 hover:bg-white/20">
                Browse Projects
              </Link>
            </div>
            <p className="text-white/50 text-xs mt-6">No credit card required · Free to post · Cancel anytime</p>
          </motion.div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-gray-900 dark:bg-surface-dark text-gray-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-violet-600 flex items-center justify-center">
                  <Zap size={16} className="text-white" />
                </div>
                <span className="text-base font-bold text-white">FreelanceHub</span>
              </div>
              <p className="text-sm leading-relaxed mb-4 max-w-xs">
                The world's most premium freelance marketplace connecting top talent with ambitious projects.
              </p>
              <p className="text-xs text-gray-500">Connect. Collaborate. Create Success.</p>
            </div>
            {[
              { title: 'Platform', links: ['Find Projects', 'Find Freelancers', 'Enterprise', 'Pricing'] },
              { title: 'Company', links: ['About', 'Blog', 'Careers', 'Press'] },
              { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Security'] },
            ].map(col => (
              <div key={col.title}>
                <h4 className="text-sm font-semibold text-white mb-4">{col.title}</h4>
                <ul className="space-y-3">
                  {col.links.map(link => (
                    <li key={link}>
                      <span className="text-sm hover:text-white transition-colors cursor-pointer">{link}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm">© 2026 FreelanceHub. All rights reserved.</p>
            <p className="text-xs">Built with ❤️ for the global talent community</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
