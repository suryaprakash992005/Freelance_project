import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MapPin, Calendar, Star, DollarSign, Briefcase, Award,
  Globe, ShieldCheck, Mail, Send, ExternalLink, Sparkles,
  BookOpen, Heart, ThumbsUp, History
} from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { useAuth } from '../../contexts/AuthContext';
import {
  mockFreelancers, mockClients, mockReviews, mockProjects
} from '../../data/mockData';
import { FreelancerProfile, ClientProfile, User } from '../../types';

export const ProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user: currentUser } = useAuth();
  
  const [activeTab, setActiveTab] = useState<'overview' | 'experience' | 'reviews'>('overview');

  // Resolve profile details
  const isMe = id === 'me' || !id || (currentUser && id === currentUser.id);
  const targetId = isMe ? (currentUser?.id || 'f1') : id;

  // Search in freelancers first, then clients
  const freelancer = mockFreelancers.find(f => f.id === targetId);
  const client = !freelancer ? mockClients.find(c => c.id === targetId) : null;

  if (!freelancer && !client) {
    return (
      <DashboardLayout>
        <div className="card p-12 text-center flex flex-col items-center justify-center">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Profile Not Found</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">The requested user profile does not exist.</p>
          <Button variant="primary" onClick={() => navigate(-1)}>Go Back</Button>
        </div>
      </DashboardLayout>
    );
  }

  const isFreelancer = !!freelancer;
  const profile: FreelancerProfile | ClientProfile = freelancer || client!;

  // Reviews for this user
  const reviews = mockReviews.filter(r => r.revieweeId === profile.id);

  return (
    <DashboardLayout>
      {/* Profile Header Card */}
      <div className="relative mb-8">
        {/* Banner image/gradient */}
        <div className="h-48 w-full rounded-3xl bg-gradient-to-r from-brand-600 to-violet-600 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-indigo-900 to-black" />
          <div className="absolute top-4 right-4 flex gap-2">
            {isMe ? (
              <Button
                variant="outline"
                size="sm"
                className="bg-white/10 text-white border-white/20 hover:bg-white/20"
                onClick={() => navigate('/settings')}
              >
                Edit Profile
              </Button>
            ) : (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  className="bg-white/10 text-white border-white/20 hover:bg-white/20"
                  leftIcon={<Heart size={14} />}
                >
                  Save
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  leftIcon={<Mail size={14} />}
                  onClick={() => navigate('/messages')}
                >
                  Contact
                </Button>
              </>
            )}
          </div>
        </div>

        {/* User Info Container */}
        <div className="px-6 sm:px-8 -mt-16 relative z-10 flex flex-col sm:flex-row items-center sm:items-end gap-6">
          <div className="w-32 h-32 rounded-full border-4 border-white dark:border-surface-dark bg-white dark:bg-surface-dark-2 overflow-hidden shadow-lg flex-shrink-0">
            <Avatar src={profile.avatar} name={profile.name} size="xl" className="w-full h-full object-cover" />
          </div>
          
          <div className="flex-1 text-center sm:text-left pb-2">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1.5">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white leading-none">
                {profile.name}
              </h1>
              {profile.isVerified && (
                <span title="Verified Professional">
                  <ShieldCheck size={18} className="text-emerald-500 fill-emerald-500/20" />
                </span>
              )}
              {isFreelancer && freelancer.level && (
                <Badge variant="purple" className="text-[10px] font-bold uppercase">{freelancer.level}</Badge>
              )}
            </div>

            <p className="text-sm font-semibold text-brand-600 dark:text-brand-400">
              {isFreelancer ? freelancer.title : client?.companyName || 'Employer'}
            </p>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 mt-3 text-xs text-gray-400 font-medium">
              <span className="flex items-center gap-1">
                <MapPin size={13} />
                {profile.location || 'Remote'}
              </span>
              <span className="flex items-center gap-1">
                <Calendar size={13} />
                Joined {new Date(profile.joinedAt).toLocaleDateString('en', { month: 'short', year: 'numeric' })}
              </span>
              {isFreelancer && (
                <span className="flex items-center gap-1">
                  <Star size={13} className="text-amber-400 fill-amber-400" />
                  {freelancer.rating} ({freelancer.reviewCount} reviews)
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Info stats + Tab details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Quick Stats / Skills */}
        <div className="space-y-6 lg:col-span-1">
          {/* Quick Metrics */}
          <div className="card p-6">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4">Quick Stats</h3>
            <div className="grid grid-cols-2 gap-4">
              {isFreelancer ? (
                <>
                  <div className="bg-gray-50 dark:bg-white/[0.02] p-3.5 rounded-2xl border border-gray-100 dark:border-white/5">
                    <span className="text-[10px] text-gray-400 uppercase font-semibold block">Hourly Rate</span>
                    <span className="text-lg font-bold text-gray-800 dark:text-white mt-1 flex items-baseline">
                      ${freelancer.hourlyRate}<span className="text-xs text-gray-400 font-normal">/hr</span>
                    </span>
                  </div>
                  <div className="bg-gray-50 dark:bg-white/[0.02] p-3.5 rounded-2xl border border-gray-100 dark:border-white/5">
                    <span className="text-[10px] text-gray-400 uppercase font-semibold block">Success Rate</span>
                    <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                      {freelancer.successRate}%
                    </span>
                  </div>
                  <div className="bg-gray-50 dark:bg-white/[0.02] p-3.5 rounded-2xl border border-gray-100 dark:border-white/5">
                    <span className="text-[10px] text-gray-400 uppercase font-semibold block">Completed</span>
                    <span className="text-lg font-bold text-gray-800 dark:text-white mt-1">
                      {freelancer.completedProjects}
                    </span>
                  </div>
                  <div className="bg-gray-50 dark:bg-white/[0.02] p-3.5 rounded-2xl border border-gray-100 dark:border-white/5">
                    <span className="text-[10px] text-gray-400 uppercase font-semibold block">Earnings</span>
                    <span className="text-lg font-bold text-gray-800 dark:text-white mt-1">
                      ${(freelancer.totalEarned / 1000).toFixed(0)}k+
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <div className="bg-gray-50 dark:bg-white/[0.02] p-3.5 rounded-2xl border border-gray-100 dark:border-white/5 col-span-2">
                    <span className="text-[10px] text-gray-400 uppercase font-semibold block">Total Spent</span>
                    <span className="text-lg font-bold text-gray-800 dark:text-white mt-1">
                      ${client?.totalSpent.toLocaleString()}+
                    </span>
                  </div>
                  <div className="bg-gray-50 dark:bg-white/[0.02] p-3.5 rounded-2xl border border-gray-100 dark:border-white/5">
                    <span className="text-[10px] text-gray-400 uppercase font-semibold block">Posted Projects</span>
                    <span className="text-lg font-bold text-gray-800 dark:text-white mt-1">
                      {client?.postedProjects}
                    </span>
                  </div>
                  <div className="bg-gray-50 dark:bg-white/[0.02] p-3.5 rounded-2xl border border-gray-100 dark:border-white/5">
                    <span className="text-[10px] text-gray-400 uppercase font-semibold block">Hire Rate</span>
                    <span className="text-lg font-bold text-gray-850 dark:text-white mt-1">
                      {client?.hireRate}%
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Skills tags */}
          {isFreelancer && freelancer.skills && (
            <div className="card p-6">
              <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4">Skills & Focus Areas</h3>
              <div className="flex flex-wrap gap-2">
                {freelancer.skills.map(skill => (
                  <Badge key={skill} variant="primary" className="py-1 px-3 text-xs">{skill}</Badge>
                ))}
              </div>
            </div>
          )}

          {/* Client Details */}
          {!isFreelancer && (
            <div className="card p-6">
              <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4">Company Overview</h3>
              <div className="space-y-3 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-400">Industry:</span>
                  <span className="font-semibold text-gray-800 dark:text-gray-200">{client?.industry || 'N/A'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Company Size:</span>
                  <span className="font-semibold text-gray-800 dark:text-gray-200">{client?.companySize || 'N/A'}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Dynamic Tabs (Overview/Experience/Reviews) */}
        <div className="space-y-6 lg:col-span-2">
          {/* Navigation Tabs */}
          <div className="flex border-b border-gray-100 dark:border-white/[0.06] overflow-x-auto hide-scrollbar gap-6">
            <button
              onClick={() => setActiveTab('overview')}
              className={`pb-4 text-sm font-semibold border-b-2 transition-all px-2 flex items-center gap-2 ${
                activeTab === 'overview'
                  ? 'border-brand-600 text-brand-600 dark:text-brand-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
            >
              <BookOpen size={16} /> Overview & Portfolio
            </button>
            {isFreelancer && (
              <button
                onClick={() => setActiveTab('experience')}
                className={`pb-4 text-sm font-semibold border-b-2 transition-all px-2 flex items-center gap-2 ${
                  activeTab === 'experience'
                    ? 'border-brand-600 text-brand-600 dark:text-brand-400'
                    : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
              >
                <Briefcase size={16} /> Work History
              </button>
            )}
            <button
              onClick={() => setActiveTab('reviews')}
              className={`pb-4 text-sm font-semibold border-b-2 transition-all px-2 flex items-center gap-2 ${
                activeTab === 'reviews'
                  ? 'border-brand-600 text-brand-600 dark:text-brand-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
            >
              <ThumbsUp size={16} /> Reviews ({reviews.length})
            </button>
          </div>

          {/* Tab Contents */}
          <div className="min-h-[300px]">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* About Bio */}
                <div className="card p-6">
                  <h3 className="text-base font-bold text-gray-900 dark:text-white mb-3">About</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed whitespace-pre-wrap">
                    {profile.bio || 'No bio description provided yet.'}
                  </p>
                </div>

                {/* Portfolio Grid (Freelancer Only) */}
                {isFreelancer && freelancer.portfolio && freelancer.portfolio.length > 0 && (
                  <div>
                    <h3 className="text-base font-bold text-gray-900 dark:text-white mb-4">Portfolio Projects</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {freelancer.portfolio.map(p => (
                        <div
                          key={p.id}
                          className="card overflow-hidden hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300 group cursor-pointer"
                        >
                          <div className="h-40 bg-gray-100 dark:bg-white/5 relative overflow-hidden">
                            <img
                              src={p.imageUrl}
                              alt={p.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>
                          <div className="p-4">
                            <h4 className="font-bold text-sm text-gray-800 dark:text-white">{p.title}</h4>
                            <p className="text-xs text-gray-500 dark:text-gray-450 mt-1 line-clamp-1">{p.description}</p>
                            <div className="flex flex-wrap gap-1 mt-3">
                              {p.tags.map(tag => (
                                <Badge key={tag} variant="gray" className="text-[9px] px-2 py-0">{tag}</Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Client projects (Client Only) */}
                {!isFreelancer && (
                  <div>
                    <h3 className="text-base font-bold text-gray-900 dark:text-white mb-4">Posted Projects</h3>
                    <div className="space-y-4">
                      {mockProjects.filter(p => p.clientId === profile.id).map(proj => (
                        <div key={proj.id} className="card p-5 hover:border-gray-200 dark:hover:border-white/10 transition-colors">
                          <div className="flex justify-between items-start gap-4">
                            <div>
                              <h4 className="font-bold text-sm text-gray-800 dark:text-white">{proj.title}</h4>
                              <p className="text-xs text-gray-400 mt-1">Budget: ${proj.budget.min.toLocaleString()} - ${proj.budget.max.toLocaleString()}</p>
                            </div>
                            <span className="text-xs bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded font-medium capitalize">
                              {proj.status.replace('_', ' ')}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'experience' && isFreelancer && (
              <div className="card p-6 space-y-6">
                <h3 className="text-base font-bold text-gray-900 dark:text-white mb-4">Work Experience</h3>
                {freelancer.experience.length === 0 ? (
                  <p className="text-xs text-gray-400">No experience details added yet.</p>
                ) : (
                  <div className="relative border-l border-gray-100 dark:border-white/10 pl-6 ml-3 space-y-8">
                    {freelancer.experience.map(exp => (
                      <div key={exp.id} className="relative">
                        {/* Dot indicator */}
                        <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-brand-500 bg-white dark:bg-surface-dark flex items-center justify-center">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-ping absolute" />
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                        </div>
                        
                        <div>
                          <span className="text-[10px] font-bold text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-900/20 px-2 py-0.5 rounded">
                            {exp.startDate} – {exp.isCurrent ? 'Present' : exp.endDate}
                          </span>
                          <h4 className="font-bold text-sm text-gray-900 dark:text-white mt-2">
                            {exp.title} <span className="font-normal text-gray-400">at</span> {exp.company}
                          </h4>
                          <p className="text-xs text-gray-550 mt-1 leading-relaxed">
                            {exp.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-4">
                {reviews.length === 0 ? (
                  <div className="card p-8 text-center text-gray-400 text-xs">
                    No reviews received yet.
                  </div>
                ) : (
                  reviews.map(rev => (
                    <div key={rev.id} className="card p-6">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex items-center gap-3">
                          <Avatar src={rev.reviewer.avatar} name={rev.reviewer.name} size="sm" />
                          <div>
                            <h4 className="font-bold text-sm text-gray-800 dark:text-white">{rev.reviewer.name}</h4>
                            <span className="text-[10px] text-gray-400 block mt-0.5">{new Date(rev.createdAt).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: rev.rating }).map((_, i) => (
                            <Star key={i} size={12} className="text-amber-400 fill-amber-400" />
                          ))}
                        </div>
                      </div>
                      
                      <p className="text-xs font-semibold text-brand-600 dark:text-brand-400 mb-2">
                        Project: {rev.projectTitle}
                      </p>
                      
                      <p className="text-xs text-gray-500 dark:text-gray-450 leading-relaxed italic">
                        "{rev.comment}"
                      </p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};
