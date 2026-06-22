import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, MapPin, CheckCircle, Clock, TrendingUp } from 'lucide-react';
import { FreelancerProfile } from '../../types';
import { Badge } from '../ui/Badge';
import { Avatar } from '../ui/Avatar';

interface FreelancerCardProps {
  freelancer: FreelancerProfile;
}

const levelColors: Record<string, string> = {
  'Rising Talent': 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  'Top Rated': 'bg-brand-100 text-brand-700 dark:bg-brand-900/30 dark:text-brand-400',
  'Top Rated Plus': 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400',
  'Expert': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
};

export const FreelancerCard: React.FC<FreelancerCardProps> = ({ freelancer }) => {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className="card p-5 flex flex-col gap-4 hover:shadow-card-hover transition-all duration-300"
    >
      {/* Header */}
      <div className="flex items-start gap-3">
        <div className="relative">
          <Avatar
            src={freelancer.avatar}
            name={freelancer.name}
            size="lg"
            online={freelancer.isOnline}
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <Link to={`/profile/${freelancer.id}`}>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                {freelancer.name}
              </h3>
            </Link>
            {freelancer.isVerified && (
              <CheckCircle size={13} className="text-brand-500 flex-shrink-0" />
            )}
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{freelancer.title}</p>
          <div className="flex items-center gap-1 mt-1">
            <MapPin size={10} className="text-gray-400 flex-shrink-0" />
            <span className="text-[10px] text-gray-400">{freelancer.location}</span>
          </div>
        </div>
        <div className="text-right flex-shrink-0">
          <div className="text-base font-bold text-gray-900 dark:text-white">${freelancer.hourlyRate}</div>
          <div className="text-[10px] text-gray-400">/hr</div>
        </div>
      </div>

      {/* Level Badge */}
      <div className="flex items-center justify-between">
        <span className={`badge text-[11px] font-medium ${levelColors[freelancer.level] || 'badge-gray'}`}>
          ✦ {freelancer.level}
        </span>
        <div className="flex items-center gap-1">
          <Star size={12} className="star-filled" />
          <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">{freelancer.rating}</span>
          <span className="text-xs text-gray-400">({freelancer.reviewCount})</span>
        </div>
      </div>

      {/* Bio */}
      <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed">
        {freelancer.bio}
      </p>

      {/* Skills */}
      <div className="flex flex-wrap gap-1.5">
        {freelancer.skills.slice(0, 4).map(skill => (
          <span key={skill} className="badge-primary badge text-[11px]">{skill}</span>
        ))}
        {freelancer.skills.length > 4 && (
          <span className="badge-gray badge text-[11px]">+{freelancer.skills.length - 4}</span>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 py-3 border-t border-gray-50 dark:border-white/[0.04]">
        <div className="text-center">
          <div className="text-sm font-bold text-gray-900 dark:text-white">{freelancer.completedProjects}</div>
          <div className="text-[10px] text-gray-400">Projects</div>
        </div>
        <div className="text-center border-x border-gray-100 dark:border-white/[0.06]">
          <div className="text-sm font-bold text-gray-900 dark:text-white">{freelancer.successRate}%</div>
          <div className="text-[10px] text-gray-400">Success</div>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center gap-0.5">
            <Clock size={9} className="text-gray-400" />
            <span className="text-sm font-bold text-gray-900 dark:text-white truncate text-xs">{freelancer.responseTime}</span>
          </div>
          <div className="text-[10px] text-gray-400">Response</div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <Link to={`/profile/${freelancer.id}`} className="flex-1 btn-outline btn btn-sm text-center">
          View Profile
        </Link>
        <Link to={`/messages?to=${freelancer.id}`} className="flex-1 btn-primary btn btn-sm text-center">
          Contact
        </Link>
      </div>
    </motion.div>
  );
};
