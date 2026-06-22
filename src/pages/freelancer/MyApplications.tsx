import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FileText, MessageSquare, Trash2, Search, ArrowRight,
  DollarSign, Clock, Calendar, Star, Building2
} from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Button } from '../../components/ui/Button';
import { Badge, StatusBadge } from '../../components/ui/Badge';
import { mockProposals } from '../../data/mockData';
import { Proposal } from '../../types';

export const MyApplications: React.FC = () => {
  const navigate = useNavigate();
  // Filter for freelancer Ethan Hartley's applications (id: 'f1')
  const [proposals, setProposals] = useState<Proposal[]>(
    mockProposals.filter(p => p.freelancerId === 'f1')
  );
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'accepted' | 'rejected'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const handleWithdraw = (id: string) => {
    if (window.confirm('Are you sure you want to withdraw this proposal?')) {
      setProposals(prev => prev.filter(p => p.id !== id));
    }
  };

  const filtered = proposals.filter(p => {
    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    const matchesSearch = p.projectTitle.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="section-title">My Applications</h1>
          <p className="section-subtitle mt-1">Track and manage proposals you have submitted to client projects.</p>
        </div>
        <Link to="/projects">
          <Button variant="gradient" size="md">
            Find More Projects
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            placeholder="Search applications by project title..."
            className="input pl-9 h-10 text-sm"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0 hide-scrollbar">
          {(['all', 'pending', 'accepted', 'rejected'] as const).map(status => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all border ${
                statusFilter === status
                  ? 'bg-brand-600 border-brand-600 text-white shadow-glow'
                  : 'bg-white dark:bg-white/5 border-gray-100 dark:border-white/5 text-gray-600 dark:text-gray-400 hover:border-gray-200 dark:hover:border-white/10'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Applications Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.length === 0 ? (
          <div className="md:col-span-2 card p-12 text-center flex flex-col items-center justify-center">
            <div className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-white/5 flex items-center justify-center text-gray-400 mb-4">
              <FileText size={24} />
            </div>
            <h3 className="text-base font-semibold text-gray-800 dark:text-white mb-1">No applications found</h3>
            <p className="text-xs text-gray-400 max-w-xs">
              You haven't submitted any proposals matching these filters. Go find some open projects!
            </p>
          </div>
        ) : (
          filtered.map(proposal => (
            <motion.div
              key={proposal.id}
              layout
              className="card flex flex-col justify-between hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="p-6">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <span className="text-[10px] text-brand-600 dark:text-brand-400 font-bold uppercase tracking-wider bg-brand-50 dark:bg-brand-900/20 px-2 py-0.5 rounded">
                      Web Development
                    </span>
                    <h3 className="text-base font-bold text-gray-900 dark:text-white mt-1.5 line-clamp-1">
                      {proposal.projectTitle}
                    </h3>
                  </div>
                  <StatusBadge status={proposal.status} />
                </div>

                {/* Cover letter summary */}
                <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mt-2 leading-relaxed mb-4">
                  {proposal.coverLetter}
                </p>

                {/* Bid metadata */}
                <div className="grid grid-cols-3 gap-2 py-3 border-y border-gray-100 dark:border-white/5 text-xs">
                  <div>
                    <span className="text-gray-400 block text-[10px] uppercase font-semibold">Your Bid</span>
                    <span className="font-bold text-gray-800 dark:text-gray-200 mt-0.5 flex items-center gap-0.5">
                      <DollarSign size={12} className="text-gray-400" />
                      {proposal.bidAmount.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[10px] uppercase font-semibold">Estimate</span>
                    <span className="font-bold text-gray-800 dark:text-gray-200 mt-0.5 flex items-center gap-0.5">
                      <Clock size={12} className="text-gray-400" />
                      {proposal.estimatedDays} Days
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[10px] uppercase font-semibold">Submitted</span>
                    <span className="font-bold text-gray-800 dark:text-gray-200 mt-0.5 flex items-center gap-0.5">
                      <Calendar size={12} className="text-gray-400" />
                      {new Date(proposal.submittedAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Application Footer */}
              <div className="px-6 py-4 bg-gray-50/50 dark:bg-white/[0.01] border-t border-gray-100 dark:border-white/[0.05] flex items-center justify-between gap-4">
                <Link
                  to={`/projects/${proposal.projectId}`}
                  className="text-xs text-brand-600 dark:text-brand-400 font-semibold hover:underline flex items-center gap-1"
                >
                  View Details <ArrowRight size={12} />
                </Link>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    leftIcon={<MessageSquare size={13} />}
                    onClick={() => navigate('/messages')}
                  >
                    Chat
                  </Button>
                  {proposal.status === 'pending' && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20"
                      leftIcon={<Trash2 size={13} />}
                      onClick={() => handleWithdraw(proposal.id)}
                    >
                      Withdraw
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </DashboardLayout>
  );
};
