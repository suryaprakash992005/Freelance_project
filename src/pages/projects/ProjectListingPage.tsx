import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Filter, Grid, List, SlidersHorizontal, X, ChevronDown,
  ArrowUpDown, MapPin, Clock
} from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { ProjectCard } from '../../components/shared/ProjectCard';
import { mockProjects } from '../../data/mockData';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { Project, FilterState } from '../../types';
import clsx from 'clsx';

const skillOptions = ['React', 'TypeScript', 'Node.js', 'Python', 'Figma', 'React Native', 'AWS', 'GraphQL', 'Next.js', 'PostgreSQL'];
const categoryOptions = ['All', 'Web Development', 'Mobile Apps', 'UI/UX Design', 'Content Writing', 'Cyber Security', 'Digital Marketing', 'Data Science'];

export const ProjectListingPage: React.FC = () => {
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [filter, setFilter] = useState<FilterState>({
    search: '',
    category: 'All',
    budgetMin: 0,
    budgetMax: 50000,
    skills: [],
    sortBy: 'newest',
    experienceLevel: '',
    projectLength: '',
  });

  const filtered = mockProjects
    .filter(p => {
      const matchSearch = !filter.search || p.title.toLowerCase().includes(filter.search.toLowerCase()) || p.description.toLowerCase().includes(filter.search.toLowerCase());
      const matchCat = filter.category === 'All' || p.category === filter.category;
      const matchBudget = p.budget.max >= filter.budgetMin && p.budget.min <= filter.budgetMax;
      const matchSkills = filter.skills.length === 0 || filter.skills.some(s => p.skills.includes(s));
      return matchSearch && matchCat && matchBudget && matchSkills;
    })
    .sort((a, b) => {
      if (filter.sortBy === 'budget_high') return b.budget.max - a.budget.max;
      if (filter.sortBy === 'budget_low') return a.budget.min - b.budget.min;
      if (filter.sortBy === 'proposals') return b.proposalCount - a.proposalCount;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  const toggleSkill = (skill: string) => {
    setFilter(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill],
    }));
  };

  return (
    <DashboardLayout>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="section-title">Browse Projects</h1>
          <p className="section-subtitle mt-1">{filtered.length} projects matching your criteria</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-5">
        {/* Sidebar Filters */}
        <AnimatePresence>
          {(filtersOpen || true) && (
            <motion.aside
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="hidden lg:block w-64 flex-shrink-0"
            >
              <div className="card p-5 space-y-6 sticky top-20">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                    <SlidersHorizontal size={15} /> Filters
                  </h3>
                  <button
                    onClick={() => setFilter({ search: '', category: 'All', budgetMin: 0, budgetMax: 50000, skills: [], sortBy: 'newest', experienceLevel: '', projectLength: '' })}
                    className="text-xs text-brand-600 dark:text-brand-400 hover:underline"
                  >
                    Clear all
                  </button>
                </div>

                {/* Category */}
                <div>
                  <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">Category</h4>
                  <div className="space-y-1.5">
                    {categoryOptions.map(cat => (
                      <button
                        key={cat}
                        onClick={() => setFilter(prev => ({ ...prev, category: cat }))}
                        className={clsx(
                          'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors',
                          filter.category === cat
                            ? 'bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-400 font-medium'
                            : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5'
                        )}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Budget */}
                <div>
                  <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">Budget Range</h4>
                  <div className="space-y-3">
                    <div className="flex gap-2 text-sm">
                      <div className="flex-1">
                        <label className="text-xs text-gray-400 mb-1 block">Min ($)</label>
                        <input
                          type="number"
                          value={filter.budgetMin}
                          onChange={e => setFilter(prev => ({ ...prev, budgetMin: +e.target.value }))}
                          className="input py-1.5 text-sm"
                          id="budget-min"
                        />
                      </div>
                      <div className="flex-1">
                        <label className="text-xs text-gray-400 mb-1 block">Max ($)</label>
                        <input
                          type="number"
                          value={filter.budgetMax}
                          onChange={e => setFilter(prev => ({ ...prev, budgetMax: +e.target.value }))}
                          className="input py-1.5 text-sm"
                          id="budget-max"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Skills */}
                <div>
                  <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {skillOptions.map(skill => (
                      <button
                        key={skill}
                        onClick={() => toggleSkill(skill)}
                        className={clsx(
                          'badge text-xs cursor-pointer transition-all',
                          filter.skills.includes(skill)
                            ? 'badge-primary'
                            : 'badge-gray hover:badge-primary'
                        )}
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Experience Level */}
                <div>
                  <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">Experience Level</h4>
                  <div className="space-y-1.5">
                    {['Entry Level', 'Intermediate', 'Expert'].map(level => (
                      <label key={level} className="flex items-center gap-2 cursor-pointer group">
                        <input
                          type="checkbox"
                          className="w-3.5 h-3.5 rounded border-gray-300 text-brand-600 focus:ring-brand-500"
                          id={`exp-${level}`}
                        />
                        <span className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors">{level}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Project Length */}
                <div>
                  <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">Project Length</h4>
                  <div className="space-y-1.5">
                    {['Short (< 1 month)', 'Medium (1-3 months)', 'Long (3+ months)'].map(len => (
                      <label key={len} className="flex items-center gap-2 cursor-pointer group">
                        <input type="checkbox" className="w-3.5 h-3.5 rounded border-gray-300 text-brand-600" id={`len-${len}`} />
                        <span className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors">{len}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Search + Sort Row */}
          <div className="flex flex-col sm:flex-row gap-3 mb-5">
            <div className="flex-1 relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="search"
                placeholder="Search projects by title, skill, or description..."
                className="input pl-9"
                value={filter.search}
                onChange={e => setFilter(prev => ({ ...prev, search: e.target.value }))}
                aria-label="Search projects"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={filter.sortBy}
                onChange={e => setFilter(prev => ({ ...prev, sortBy: e.target.value as FilterState['sortBy'] }))}
                className="input py-2.5 text-sm w-auto"
                aria-label="Sort projects"
              >
                <option value="newest">Newest First</option>
                <option value="budget_high">Budget: High to Low</option>
                <option value="budget_low">Budget: Low to High</option>
                <option value="proposals">Most Proposals</option>
              </select>
              {/* View Toggle */}
              <div className="flex bg-gray-100 dark:bg-white/10 rounded-xl p-1">
                <button
                  onClick={() => setView('grid')}
                  className={clsx('p-2 rounded-lg transition-colors', view === 'grid' ? 'bg-white dark:bg-white/20 shadow-sm' : 'text-gray-400')}
                  aria-label="Grid view"
                >
                  <Grid size={16} />
                </button>
                <button
                  onClick={() => setView('list')}
                  className={clsx('p-2 rounded-lg transition-colors', view === 'list' ? 'bg-white dark:bg-white/20 shadow-sm' : 'text-gray-400')}
                  aria-label="List view"
                >
                  <List size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Active Filters */}
          {(filter.skills.length > 0 || filter.category !== 'All') && (
            <div className="flex flex-wrap gap-2 mb-4">
              {filter.category !== 'All' && (
                <Badge variant="primary">
                  {filter.category}
                  <button onClick={() => setFilter(p => ({ ...p, category: 'All' }))} className="ml-1 hover:opacity-70">
                    <X size={10} />
                  </button>
                </Badge>
              )}
              {filter.skills.map(s => (
                <Badge key={s} variant="primary">
                  {s}
                  <button onClick={() => toggleSkill(s)} className="ml-1 hover:opacity-70">
                    <X size={10} />
                  </button>
                </Badge>
              ))}
            </div>
          )}

          {/* Projects Grid/List */}
          {filtered.length === 0 ? (
            <div className="card p-16 text-center">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-base font-semibold text-gray-800 dark:text-gray-200 mb-2">No projects found</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Try adjusting your filters or search term</p>
            </div>
          ) : (
            <div className={clsx(
              view === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 gap-5' : 'space-y-4'
            )}>
              {filtered.map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <ProjectCard project={project} view={view} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};
