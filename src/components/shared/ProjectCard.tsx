import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, DollarSign, Users, Clock, ArrowRight, Zap, Star } from 'lucide-react';
import { Project } from '../../types';
import { Badge, StatusBadge } from '../ui/Badge';
import { Avatar } from '../ui/Avatar';
import clsx from 'clsx';

interface ProjectCardProps {
  project: Project;
  view?: 'grid' | 'list';
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, view = 'grid' }) => {
  const daysLeft = Math.ceil(
    (new Date(project.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
  );

  if (view === 'list') {
    return (
      <motion.div
        whileHover={{ x: 2 }}
        className="card p-5 flex flex-col sm:flex-row gap-4 hover:shadow-card-hover transition-all duration-300"
      >
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <StatusBadge status={project.status} />
            {project.isUrgent && <Badge variant="danger" dot>Urgent</Badge>}
            {project.isFeatured && <Badge variant="purple">Featured</Badge>}
            <span className="badge-gray badge">{project.category}</span>
          </div>
          <Link to={`/projects/${project.id}`} className="block">
            <h3 className="text-base font-semibold text-gray-900 dark:text-white hover:text-brand-600 dark:hover:text-brand-400 transition-colors line-clamp-1">
              {project.title}
            </h3>
          </Link>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">{project.description}</p>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {project.skills.slice(0, 4).map(skill => (
              <span key={skill} className="badge-primary badge text-[11px]">{skill}</span>
            ))}
            {project.skills.length > 4 && (
              <span className="badge-gray badge text-[11px]">+{project.skills.length - 4}</span>
            )}
          </div>
        </div>
        <div className="flex sm:flex-col items-center sm:items-end gap-4 sm:gap-2 flex-shrink-0">
          <div className="text-right">
            <div className="text-base font-bold text-gray-900 dark:text-white">
              ${project.budget.min.toLocaleString()} – ${project.budget.max.toLocaleString()}
            </div>
            <div className="text-xs text-gray-400">{project.budget.type === 'fixed' ? 'Fixed Price' : 'Per Hour'}</div>
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-400">
            <Users size={12} />{project.proposalCount} proposals
          </div>
          <Link to={`/projects/${project.id}`} className="btn-primary btn btn-sm flex-shrink-0">
            View <ArrowRight size={14} />
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className="card p-5 flex flex-col gap-4 hover:shadow-card-hover transition-all duration-300 group"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          <StatusBadge status={project.status} />
          {project.isUrgent && (
            <Badge variant="danger">
              <Zap size={10} />Urgent
            </Badge>
          )}
          {project.isFeatured && <Badge variant="purple"><Star size={10} />Featured</Badge>}
        </div>
        <span className="text-xs text-gray-400 flex-shrink-0">{project.category}</span>
      </div>

      {/* Title */}
      <div>
        <Link to={`/projects/${project.id}`}>
          <h3 className="text-base font-semibold text-gray-900 dark:text-white hover:text-brand-600 dark:hover:text-brand-400 transition-colors line-clamp-2 leading-snug group-hover:text-brand-600 dark:group-hover:text-brand-400">
            {project.title}
          </h3>
        </Link>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1.5 line-clamp-2 leading-relaxed">
          {project.description}
        </p>
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-1.5">
        {project.skills.slice(0, 3).map(skill => (
          <span key={skill} className="badge-primary badge text-[11px]">{skill}</span>
        ))}
        {project.skills.length > 3 && (
          <span className="badge-gray badge text-[11px]">+{project.skills.length - 3} more</span>
        )}
      </div>

      {/* Client */}
      <div className="flex items-center gap-2.5 py-3 border-t border-b border-gray-50 dark:border-white/[0.04]">
        <Avatar name={project.client.name} size="sm" />
        <div className="flex-1 min-w-0">
          <div className="text-xs font-medium text-gray-700 dark:text-gray-300 truncate">{project.client.name}</div>
          <div className="flex items-center gap-1">
            <Star size={10} className="star-filled" />
            <span className="text-[10px] text-gray-400">{project.client.rating} · {project.client.location}</span>
          </div>
        </div>
        <div className="text-xs text-gray-400 flex-shrink-0">{project.client.totalSpent} spent</div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between gap-2">
        <div className="space-y-1">
          <div className="flex items-center gap-1 text-sm font-bold text-gray-900 dark:text-white">
            <DollarSign size={14} className="text-brand-500" />
            {project.budget.min.toLocaleString()} – {project.budget.max.toLocaleString()}
          </div>
          <div className="text-xs text-gray-400 capitalize">{project.budget.type} price</div>
        </div>
        <div className="text-right space-y-1">
          <div className={clsx(
            'flex items-center gap-1 text-xs font-medium',
            daysLeft < 7 ? 'text-rose-500' : daysLeft < 14 ? 'text-amber-500' : 'text-gray-500 dark:text-gray-400'
          )}>
            <Clock size={11} />
            {daysLeft > 0 ? `${daysLeft}d left` : 'Expired'}
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-400">
            <Users size={11} /> {project.proposalCount}
          </div>
        </div>
      </div>

      <Link to={`/projects/${project.id}`} className="btn-outline btn btn-sm w-full">
        View Project <ArrowRight size={14} />
      </Link>
    </motion.div>
  );
};
