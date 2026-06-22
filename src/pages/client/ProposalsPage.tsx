import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText, MessageSquare, Check, X, Search, Filter,
  DollarSign, Clock, Star, Award, ChevronDown, ChevronUp, AlertCircle
} from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Button } from '../../components/ui/Button';
import { Badge, StatusBadge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { mockProposals, mockProjects } from '../../data/mockData';
import { Proposal } from '../../types';

export const ProposalsPage: React.FC = () => {
  const navigate = useNavigate();
  const [proposals, setProposals] = useState<Proposal[]>(mockProposals);
  const [filterProject, setFilterProject] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedProposal, setExpandedProposal] = useState<string | null>(null);

  // Actions
  const handleAccept = (id: string) => {
    setProposals(prev =>
      prev.map(p => (p.id === id ? { ...p, status: 'accepted' as const } : p))
    );
  };

  const handleReject = (id: string) => {
    setProposals(prev =>
      prev.map(p => (p.id === id ? { ...p, status: 'rejected' as const } : p))
    );
  };

  const toggleExpand = (id: string) => {
    setExpandedProposal(prev => (prev === id ? null : id));
  };

  // Filtering logic
  const filteredProposals = proposals.filter(p => {
    const matchesProject = filterProject === 'all' || p.projectId === filterProject;
    const matchesStatus = filterStatus === 'all' || p.status === filterStatus;
    const matchesSearch =
      p.freelancer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.freelancer.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.coverLetter.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesProject && matchesStatus && matchesSearch;
  });

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="section-title">Manage Proposals</h1>
          <p className="section-subtitle mt-1">Review freelancer applications, communicate, and award contracts.</p>
        </div>
        <Link to="/client/create-project">
          <Button variant="gradient" size="md">
            Create Project
          </Button>
        </Link>
      </div>

      {/* Filter Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="md:col-span-2 relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            placeholder="Search proposals by freelancer, title, or cover letter..."
            className="input pl-10 h-10 text-sm"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>

        <div>
          <select
            className="input h-10 py-0 text-sm cursor-pointer"
            value={filterProject}
            onChange={e => setFilterProject(e.target.value)}
          >
            <option value="all">All Projects</option>
            {mockProjects.map(proj => (
              <option key={proj.id} value={proj.id}>{proj.title}</option>
            ))}
          </select>
        </div>

        <div>
          <select
            className="input h-10 py-0 text-sm cursor-pointer"
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value)}
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="accepted">Accepted</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Proposals List */}
      <div className="space-y-4">
        {filteredProposals.length === 0 ? (
          <div className="card p-12 text-center flex flex-col items-center justify-center">
            <div className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-white/5 flex items-center justify-center text-gray-400 mb-4">
              <FileText size={24} />
            </div>
            <h3 className="text-base font-semibold text-gray-800 dark:text-white mb-1">No proposals found</h3>
            <p className="text-xs text-gray-400 max-w-xs">
              Try adjusting your filters or search terms. You will see submitted proposals here once freelancers apply.
            </p>
          </div>
        ) : (
          filteredProposals.map(proposal => {
            const isExpanded = expandedProposal === proposal.id;
            return (
              <motion.div
                key={proposal.id}
                layout
                className="card overflow-hidden hover:border-gray-200 dark:hover:border-white/10 transition-colors"
              >
                <div className="p-6">
                  {/* Proposal Metadata */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div className="flex gap-4">
                      <Avatar
                        src={proposal.freelancer.avatar}
                        name={proposal.freelancer.name}
                        size="md"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                            {proposal.freelancer.name}
                          </h3>
                          {proposal.freelancer.level && (
                            <Badge variant="purple" className="text-[10px] uppercase font-bold py-0">
                              {proposal.freelancer.level}
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                          {proposal.freelancer.title}
                        </p>
                        
                        <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-400">
                          <span className="flex items-center gap-1">
                            <Star size={12} className="text-amber-400 fill-amber-400" />
                            {proposal.freelancer.rating} ({proposal.freelancer.reviewCount} reviews)
                          </span>
                          <span>•</span>
                          <span>{proposal.freelancer.location}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-1.5">
                      <StatusBadge status={proposal.status} />
                      <div className="text-sm font-semibold text-gray-900 dark:text-white mt-1">
                        ${proposal.bidAmount.toLocaleString()}
                      </div>
                      <div className="text-[11px] text-gray-400">
                        Estimated {proposal.estimatedDays} days
                      </div>
                    </div>
                  </div>

                  {/* Project Linked Info */}
                  <div className="bg-gray-50 dark:bg-white/[0.02] rounded-xl px-4 py-2.5 flex items-center justify-between text-xs mb-4">
                    <span className="text-gray-500">Proposal for:</span>
                    <Link
                      to={`/projects/${proposal.projectId}`}
                      className="font-medium text-brand-600 dark:text-brand-400 hover:underline"
                    >
                      {proposal.projectTitle}
                    </Link>
                  </div>

                  {/* Cover Letter Snippet */}
                  <div className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                    {isExpanded ? proposal.coverLetter : `${proposal.coverLetter.substring(0, 180)}...`}
                  </div>

                  {/* Expansion / Toggle */}
                  <button
                    onClick={() => toggleExpand(proposal.id)}
                    className="flex items-center gap-1 text-xs text-brand-600 dark:text-brand-400 font-semibold hover:underline mt-3"
                  >
                    {isExpanded ? (
                      <>Show Less <ChevronUp size={12} /></>
                    ) : (
                      <>Read Cover Letter <ChevronDown size={12} /></>
                    )}
                  </button>

                  {/* Expanded Milestones */}
                  <AnimatePresence>
                    {isExpanded && proposal.milestones && proposal.milestones.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-6 pt-6 border-t border-gray-100 dark:border-white/5"
                      >
                        <h4 className="text-xs font-semibold uppercase text-gray-400 tracking-wider mb-3">
                          Proposed Milestones ({proposal.milestones.length})
                        </h4>
                        <div className="space-y-3">
                          {proposal.milestones.map((m, idx) => (
                            <div
                              key={m.id}
                              className="flex justify-between items-center bg-gray-50/50 dark:bg-white/[0.01] p-3 rounded-xl border border-gray-100 dark:border-white/5"
                            >
                              <div className="flex items-center gap-3">
                                <span className="w-5 h-5 rounded-full bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 flex items-center justify-center text-[10px] font-bold">
                                  {idx + 1}
                                </span>
                                <div>
                                  <div className="text-sm font-medium text-gray-800 dark:text-gray-200">{m.title}</div>
                                  <div className="text-[10px] text-gray-400 mt-0.5">
                                    Due: {new Date(m.dueDate).toLocaleDateString()}
                                  </div>
                                </div>
                              </div>
                              <div className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                                ${m.amount.toLocaleString()}
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Card Actions Footer */}
                {proposal.status === 'pending' && (
                  <div className="px-6 py-4 bg-gray-50/50 dark:bg-white/[0.01] border-t border-gray-100 dark:border-white/[0.05] flex items-center justify-between gap-4">
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        leftIcon={<MessageSquare size={14} />}
                        onClick={() => navigate('/messages')}
                      >
                        Chat
                      </Button>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20"
                        leftIcon={<X size={14} />}
                        onClick={() => handleReject(proposal.id)}
                      >
                        Reject
                      </Button>
                      <Button
                        variant="primary"
                        size="sm"
                        leftIcon={<Check size={14} />}
                        onClick={() => handleAccept(proposal.id)}
                      >
                        Accept Proposal
                      </Button>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })
        )}
      </div>
    </DashboardLayout>
  );
};
