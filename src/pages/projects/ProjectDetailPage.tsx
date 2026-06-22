import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Calendar, DollarSign, Users, Clock, MapPin, Star,
  Paperclip, ArrowLeft, Share2, Bookmark, CheckCircle,
  Shield, TrendingUp, Send, ChevronRight, ExternalLink
} from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Badge, StatusBadge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { Textarea, Input } from '../../components/ui/Input';
import { mockProjects, mockProposals } from '../../data/mockData';
import { useAuth } from '../../contexts/AuthContext';
import clsx from 'clsx';

export const ProjectDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { role } = useAuth();
  const [proposalModal, setProposalModal] = useState(false);
  const [proposalData, setProposalData] = useState({ cover: '', bid: '', days: '' });
  const [bookmarked, setBookmarked] = useState(false);

  const project = mockProjects.find(p => p.id === id) || mockProjects[0];
  const proposals = mockProposals.filter(p => p.projectId === project.id);

  const daysLeft = Math.ceil((new Date(project.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24));

  return (
    <DashboardLayout>
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-6">
        <Link to="/projects" className="hover:text-brand-600 dark:hover:text-brand-400 flex items-center gap-1 transition-colors">
          <ArrowLeft size={14} /> Projects
        </Link>
        <ChevronRight size={14} />
        <span className="text-gray-700 dark:text-gray-300 line-clamp-1">{project.title}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-5">
          {/* Header Card */}
          <div className="card p-6">
            <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
              <div className="flex flex-wrap gap-2">
                <StatusBadge status={project.status} />
                {project.isUrgent && <Badge variant="danger">🚨 Urgent</Badge>}
                {project.isFeatured && <Badge variant="purple">⭐ Featured</Badge>}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setBookmarked(!bookmarked)}
                  className={clsx('btn btn-outline btn-sm', bookmarked && 'bg-amber-50 dark:bg-amber-900/20 border-amber-300 text-amber-600')}
                >
                  <Bookmark size={14} className={bookmarked ? 'fill-amber-500 text-amber-500' : ''} />
                </button>
                <button className="btn btn-outline btn-sm">
                  <Share2 size={14} /> Share
                </button>
              </div>
            </div>

            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-3">{project.title}</h1>

            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-500 dark:text-gray-400 mb-5">
              <span className="flex items-center gap-1.5"><Clock size={14} className="text-brand-500" /> Posted {new Date(project.createdAt).toLocaleDateString()}</span>
              <span className="flex items-center gap-1.5"><Users size={14} className="text-violet-500" /> {project.proposalCount} proposals</span>
              <span className="flex items-center gap-1.5"><Calendar size={14} className="text-emerald-500" /> Deadline: {new Date(project.deadline).toLocaleDateString()}</span>
              <span className="flex items-center gap-1.5 capitalize">{project.experienceLevel} level</span>
            </div>

            <div className="prose prose-sm dark:prose-invert max-w-none">
              <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line leading-relaxed text-sm">{project.description}</p>
            </div>
          </div>

          {/* Skills Required */}
          <div className="card p-6">
            <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-4">Skills Required</h2>
            <div className="flex flex-wrap gap-2">
              {project.skills.map(skill => (
                <span key={skill} className="badge-primary badge text-sm py-1.5 px-3">{skill}</span>
              ))}
            </div>
          </div>

          {/* Proposals Section (Client view) */}
          {role === 'client' && proposals.length > 0 && (
            <div className="card p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-base font-semibold text-gray-900 dark:text-white">
                  Proposals ({proposals.length})
                </h2>
              </div>
              <div className="space-y-4">
                {proposals.map(proposal => (
                  <div key={proposal.id} className="border border-gray-100 dark:border-white/[0.06] rounded-xl p-5">
                    <div className="flex items-start gap-4">
                      <Avatar src={proposal.freelancer.avatar} name={proposal.freelancer.name} size="md" online={proposal.freelancer.isOnline} />
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="font-semibold text-gray-900 dark:text-white text-sm">{proposal.freelancer.name}</span>
                          <CheckCircle size={13} className="text-brand-500" />
                          <span className="badge-purple badge text-[11px]">{proposal.freelancer.level}</span>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400 mb-3">
                          <span className="flex items-center gap-1"><Star size={11} className="text-amber-400 fill-amber-400" /> {proposal.freelancer.rating} ({proposal.freelancer.reviewCount})</span>
                          <span>{proposal.freelancer.completedProjects} projects</span>
                          <span>{proposal.freelancer.successRate}% success</span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3 leading-relaxed">{proposal.coverLetter}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="text-lg font-bold text-gray-900 dark:text-white">${proposal.bidAmount.toLocaleString()}</div>
                        <div className="text-xs text-gray-400">{proposal.estimatedDays} days</div>
                        <StatusBadge status={proposal.status} />
                      </div>
                    </div>
                    {proposal.status === 'pending' && (
                      <div className="flex gap-2 mt-4 pt-4 border-t border-gray-50 dark:border-white/[0.04]">
                        <Button variant="success" size="sm">Accept Proposal</Button>
                        <Button variant="danger" size="sm">Decline</Button>
                        <Button variant="outline" size="sm">Message</Button>
                        <Link to={`/profile/${proposal.freelancerId}`} className="btn btn-ghost btn-sm ml-auto flex items-center gap-1">
                          View Profile <ExternalLink size={12} />
                        </Link>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* Budget & Apply Card */}
          <div className="card p-6 sticky top-20">
            <div className="text-center mb-5 pb-5 border-b border-gray-100 dark:border-white/[0.06]">
              <div className="text-3xl font-extrabold text-gray-900 dark:text-white mb-1">
                ${project.budget.min.toLocaleString()} – ${project.budget.max.toLocaleString()}
              </div>
              <div className="text-sm text-gray-400 capitalize">{project.budget.type} price</div>
              {daysLeft > 0 && (
                <div className={clsx(
                  'inline-flex items-center gap-1 mt-2 text-xs font-medium px-3 py-1 rounded-full',
                  daysLeft < 7 ? 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400' :
                  daysLeft < 14 ? 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400' :
                  'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400'
                )}>
                  <Clock size={11} /> {daysLeft} days left to apply
                </div>
              )}
            </div>

            <div className="space-y-3 mb-5">
              {[
                { icon: <DollarSign size={14} />, label: 'Budget Type', value: project.budget.type === 'fixed' ? 'Fixed Price' : 'Hourly Rate' },
                { icon: <Clock size={14} />, label: 'Duration', value: project.projectLength === 'short' ? 'Under 1 month' : project.projectLength === 'medium' ? '1-3 months' : '3+ months' },
                { icon: <TrendingUp size={14} />, label: 'Experience', value: `${project.experienceLevel.charAt(0).toUpperCase()}${project.experienceLevel.slice(1)} Level` },
                { icon: <Users size={14} />, label: 'Proposals', value: `${project.proposalCount} received` },
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                    <span className="text-brand-500">{item.icon}</span> {item.label}
                  </span>
                  <span className="font-medium text-gray-800 dark:text-gray-200">{item.value}</span>
                </div>
              ))}
            </div>

            {role === 'freelancer' ? (
              <Button
                onClick={() => setProposalModal(true)}
                variant="gradient"
                size="lg"
                fullWidth
                leftIcon={<Send size={15} />}
              >
                Submit Proposal
              </Button>
            ) : (
              <Button variant="outline" size="lg" fullWidth>
                Edit Project
              </Button>
            )}
          </div>

          {/* Client Info */}
          <div className="card p-5">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">About the Client</h3>
            <div className="flex items-center gap-3 mb-4">
              <Avatar name={project.client.name} size="md" />
              <div>
                <div className="font-semibold text-sm text-gray-900 dark:text-white">{project.client.name}</div>
                <div className="flex items-center gap-1 text-xs text-gray-400">
                  <MapPin size={10} /> {project.client.location}
                </div>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Rating</span>
                <span className="flex items-center gap-1 font-medium text-gray-800 dark:text-white">
                  <Star size={12} className="fill-amber-400 text-amber-400" /> {project.client.rating}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Total Spent</span>
                <span className="font-medium text-gray-800 dark:text-white">{project.client.totalSpent}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Member since</span>
                <span className="font-medium text-gray-800 dark:text-white">Jan 2022</span>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-100 dark:border-white/[0.06] text-xs text-emerald-600 dark:text-emerald-400">
              <Shield size={12} /> Payment verified
            </div>
          </div>
        </div>
      </div>

      {/* Proposal Modal */}
      <Modal isOpen={proposalModal} onClose={() => setProposalModal(false)} title="Submit Your Proposal" size="lg">
        <form className="space-y-4">
          <Textarea
            label="Cover Letter"
            placeholder="Introduce yourself and explain why you're the perfect fit for this project..."
            rows={6}
            value={proposalData.cover}
            onChange={e => setProposalData(p => ({ ...p, cover: e.target.value }))}
            id="proposal-cover"
            hint="A strong cover letter significantly increases your chances of getting hired."
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Your Bid Amount ($)"
              type="number"
              placeholder={`${project.budget.min}–${project.budget.max}`}
              value={proposalData.bid}
              onChange={e => setProposalData(p => ({ ...p, bid: e.target.value }))}
              leftIcon={<DollarSign size={15} />}
              id="proposal-bid"
            />
            <Input
              label="Estimated Days"
              type="number"
              placeholder="e.g. 30"
              value={proposalData.days}
              onChange={e => setProposalData(p => ({ ...p, days: e.target.value }))}
              leftIcon={<Clock size={15} />}
              id="proposal-days"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <Button type="button" onClick={() => setProposalModal(false)} variant="outline" size="md">Cancel</Button>
            <Button type="submit" variant="gradient" size="md" fullWidth leftIcon={<Send size={14} />}>
              Submit Proposal
            </Button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
};
