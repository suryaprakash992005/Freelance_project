import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, ArrowRight, Check, Zap, Sparkles,
  Info, DollarSign, Calendar, Sliders, ListPlus
} from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Button } from '../../components/ui/Button';
import { Input, Textarea, Select } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { categories } from '../../data/mockData';

const steps = [
  { id: 'details', title: 'Project Info', description: 'Title, category & description' },
  { id: 'skills', title: 'Requirements', description: 'Skills & experience levels' },
  { id: 'budget', title: 'Budget & Time', description: 'Pricing models & estimates' },
  { id: 'review', title: 'Review & Publish', description: 'Final check before launch' }
];

export const CreateProject: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    title: '',
    category: 'Web Development',
    description: '',
    skills: [] as string[],
    skillInput: '',
    experienceLevel: 'intermediate' as 'entry' | 'intermediate' | 'expert',
    budgetType: 'fixed' as 'fixed' | 'hourly',
    budgetMin: '',
    budgetMax: '',
    projectLength: 'medium' as 'short' | 'medium' | 'long',
    deadline: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validateStep = () => {
    const nextErrors: Record<string, string> = {};
    if (currentStep === 0) {
      if (!formData.title.trim()) nextErrors.title = 'Project title is required';
      else if (formData.title.length < 10) nextErrors.title = 'Title must be at least 10 characters';
      if (!formData.description.trim()) nextErrors.description = 'Description is required';
      else if (formData.description.length < 50) nextErrors.description = 'Description must be at least 50 characters';
    }
    if (currentStep === 1) {
      if (formData.skills.length === 0) nextErrors.skills = 'Please add at least one required skill';
    }
    if (currentStep === 2) {
      if (!formData.budgetMin) nextErrors.budgetMin = 'Minimum budget is required';
      if (!formData.budgetMax) nextErrors.budgetMax = 'Maximum budget is required';
      if (Number(formData.budgetMin) > Number(formData.budgetMax)) {
        nextErrors.budgetMax = 'Max budget must be greater than min budget';
      }
      if (!formData.deadline) nextErrors.deadline = 'Deadline is required';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    let canProceed = false;
    if (currentStep === 1 && formData.skillInput.trim()) {
      const newSkill = formData.skillInput.trim();
      const updatedSkills = formData.skills.includes(newSkill)
        ? formData.skills
        : [...formData.skills, newSkill];
      
      setFormData(prev => ({
        ...prev,
        skills: updatedSkills,
        skillInput: ''
      }));
      setErrors(prev => ({ ...prev, skills: '' }));
      canProceed = updatedSkills.length > 0;
    } else {
      canProceed = validateStep();
    }
    
    if (canProceed) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleAddSkill = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const newSkill = formData.skillInput.trim();
      if (newSkill && !formData.skills.includes(newSkill)) {
        setFormData(prev => ({
          ...prev,
          skills: [...prev.skills, newSkill],
          skillInput: ''
        }));
        setErrors(prev => ({ ...prev, skills: '' }));
      }
    }
  };

  const handleRemoveSkill = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s !== skill)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep()) return;

    setIsSubmitting(true);
    // Mock network request
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/client/dashboard')}
            className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-brand-600 dark:hover:text-brand-400 transition-colors mb-3"
          >
            <ArrowLeft size={14} /> Back to Dashboard
          </button>
          <h1 className="section-title">Create a Project</h1>
          <p className="section-subtitle mt-1">Post a new workspace gig and connect with premium freelancers.</p>
        </div>

        {isSuccess ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card p-8 text-center flex flex-col items-center justify-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl" />
            
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 text-emerald-500 flex items-center justify-center mb-6">
              <Check size={32} className="stroke-[3]" />
            </div>
            
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Project Posted Successfully!</h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-md mb-8">
              Your project "<strong>{formData.title}</strong>" is now live. We are notifying matching freelancers right now. Expect proposals shortly!
            </p>

            <div className="flex gap-4">
              <Button variant="outline" onClick={() => navigate('/projects')}>
                View My Projects
              </Button>
              <Button variant="primary" onClick={() => navigate('/client/dashboard')}>
                Go to Dashboard
              </Button>
            </div>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Step Indicators Sidebar */}
            <div className="lg:col-span-1 flex flex-row lg:flex-col gap-4 overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 scrollbar-none border-b lg:border-b-0 lg:border-r border-gray-100 dark:border-white/[0.06] pr-0 lg:pr-6">
              {steps.map((step, idx) => {
                const isCompleted = currentStep > idx;
                const isActive = currentStep === idx;
                return (
                  <div key={step.id} className="flex items-center lg:items-start gap-3 flex-shrink-0">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-semibold flex-shrink-0 transition-all ${
                      isCompleted ? 'bg-emerald-500 text-white' :
                      isActive ? 'bg-brand-600 text-white shadow-glow' : 'bg-gray-100 dark:bg-white/5 text-gray-400 dark:text-gray-600'
                    }`}>
                      {isCompleted ? <Check size={14} /> : idx + 1}
                    </div>
                    <div className="hidden sm:block text-left">
                      <div className={`text-xs font-semibold ${isActive ? 'text-gray-900 dark:text-white' : 'text-gray-400 dark:text-gray-600'}`}>
                        {step.title}
                      </div>
                      <div className="text-[10px] text-gray-400 dark:text-gray-500 hidden lg:block">{step.description}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Form Section */}
            <div className="lg:col-span-3">
              <div className="card p-6 min-h-[400px] flex flex-col justify-between">
                <form onSubmit={handleSubmit} className="flex-1 flex flex-col">
                  <AnimatePresence mode="wait">
                    {currentStep === 0 && (
                      <motion.div
                        key="step0"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="space-y-6 flex-1"
                      >
                        <div>
                          <h2 className="text-base font-bold text-gray-900 dark:text-white mb-1">Project Details</h2>
                          <p className="text-xs text-gray-400">Describe what you need built and categorise it appropriately.</p>
                        </div>

                        <Input
                          label="Project Title"
                          placeholder="e.g. Build a Modern SaaS Analytics Dashboard"
                          value={formData.title}
                          onChange={e => setFormData(prev => ({ ...prev, title: e.target.value }))}
                          error={errors.title}
                        />

                        <Select
                          label="Project Category"
                          options={categories.map(c => ({ value: c.name, label: c.name }))}
                          value={formData.category}
                          onChange={e => setFormData(prev => ({ ...prev, category: e.target.value }))}
                        />

                        <Textarea
                          label="Project Description"
                          placeholder="Provide a detailed description of the project, goals, key deliverables, and technical requirements..."
                          value={formData.description}
                          onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
                          error={errors.description}
                          hint="At least 50 characters. Markdown formatting is supported."
                        />
                      </motion.div>
                    )}

                    {currentStep === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="space-y-6 flex-1"
                      >
                        <div>
                          <h2 className="text-base font-bold text-gray-900 dark:text-white mb-1">Requirements</h2>
                          <p className="text-xs text-gray-400">Define the skills required and the expected level of expertise.</p>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                            Required Skills
                          </label>
                          <div className="relative">
                            <Input
                              placeholder="Type a skill and press Enter (e.g. React, Docker)"
                              value={formData.skillInput}
                              onChange={e => setFormData(prev => ({ ...prev, skillInput: e.target.value }))}
                              onKeyDown={handleAddSkill}
                              error={errors.skills}
                              rightIcon={
                                formData.skillInput.trim() ? (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const newSkill = formData.skillInput.trim();
                                      if (!formData.skills.includes(newSkill)) {
                                        setFormData(prev => ({
                                          ...prev,
                                          skills: [...prev.skills, newSkill],
                                          skillInput: ''
                                        }));
                                        setErrors(prev => ({ ...prev, skills: '' }));
                                      }
                                    }}
                                    className="px-2.5 py-1 bg-brand-600 hover:bg-brand-700 text-white rounded-lg font-semibold text-xs transition-colors shadow-sm"
                                  >
                                    Add
                                  </button>
                                ) : null
                              }
                            />
                          </div>
                          
                          {formData.skills.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-3">
                              {formData.skills.map(skill => (
                                <Badge key={skill} variant="primary" className="pl-3 py-1 flex items-center gap-1.5 text-xs">
                                  {skill}
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveSkill(skill)}
                                    className="hover:bg-brand-200 dark:hover:bg-brand-800 rounded-full p-0.5"
                                  >
                                    &times;
                                  </button>
                                </Badge>
                              ))}
                            </div>
                          )}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Experience Level Required
                          </label>
                          <div className="grid grid-cols-3 gap-3">
                            {(['entry', 'intermediate', 'expert'] as const).map(level => (
                              <button
                                key={level}
                                type="button"
                                onClick={() => setFormData(prev => ({ ...prev, experienceLevel: level }))}
                                className={`flex flex-col items-center justify-center p-4 rounded-xl border text-center transition-all ${
                                  formData.experienceLevel === level
                                    ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-950/20 text-brand-600 dark:text-brand-400'
                                    : 'border-gray-200 dark:border-white/10 hover:border-gray-300 dark:hover:border-white/20'
                                }`}
                              >
                                <span className="capitalize text-sm font-semibold">{level}</span>
                                <span className="text-[10px] text-gray-400 mt-1">
                                  {level === 'entry' ? 'Standard & low cost' :
                                   level === 'intermediate' ? 'Good value/experience' : 'Top tier specialist'}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {currentStep === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="space-y-6 flex-1"
                      >
                        <div>
                          <h2 className="text-base font-bold text-gray-900 dark:text-white mb-1">Budget & Timeline</h2>
                          <p className="text-xs text-gray-400">Decide how you want to pay and when you need it delivered.</p>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Pricing Model
                          </label>
                          <div className="grid grid-cols-2 gap-4">
                            <button
                              type="button"
                              onClick={() => setFormData(prev => ({ ...prev, budgetType: 'fixed' }))}
                              className={`flex items-center gap-3 p-4 rounded-xl border transition-all ${
                                formData.budgetType === 'fixed'
                                  ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-950/20 text-brand-600 dark:text-brand-400'
                                  : 'border-gray-200 dark:border-white/10 hover:border-gray-300 dark:hover:border-white/20'
                              }`}
                            >
                              <Zap size={18} />
                              <div className="text-left">
                                <span className="block text-sm font-semibold">Fixed Price</span>
                                <span className="text-[10px] text-gray-400">Pay a static amount for milestone deliverables.</span>
                              </div>
                            </button>
                            <button
                              type="button"
                              onClick={() => setFormData(prev => ({ ...prev, budgetType: 'hourly' }))}
                              className={`flex items-center gap-3 p-4 rounded-xl border transition-all ${
                                formData.budgetType === 'hourly'
                                  ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-950/20 text-brand-600 dark:text-brand-400'
                                  : 'border-gray-200 dark:border-white/10 hover:border-gray-300 dark:hover:border-white/20'
                              }`}
                            >
                              <Calendar size={18} />
                              <div className="text-left">
                                <span className="block text-sm font-semibold">Hourly Rate</span>
                                <span className="text-[10px] text-gray-400">Pay per hour of logged tracker work.</span>
                              </div>
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <Input
                            label={`Min Budget (${formData.budgetType === 'hourly' ? '$/hr' : '$'})`}
                            type="number"
                            placeholder="Min"
                            leftIcon={<DollarSign size={14} />}
                            value={formData.budgetMin}
                            onChange={e => setFormData(prev => ({ ...prev, budgetMin: e.target.value }))}
                            error={errors.budgetMin}
                          />
                          <Input
                            label={`Max Budget (${formData.budgetType === 'hourly' ? '$/hr' : '$'})`}
                            type="number"
                            placeholder="Max"
                            leftIcon={<DollarSign size={14} />}
                            value={formData.budgetMax}
                            onChange={e => setFormData(prev => ({ ...prev, budgetMax: e.target.value }))}
                            error={errors.budgetMax}
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <Select
                            label="Project Length"
                            options={[
                              { value: 'short', label: 'Short (< 1 month)' },
                              { value: 'medium', label: 'Medium (1 - 3 months)' },
                              { value: 'long', label: 'Long (3+ months)' }
                            ]}
                            value={formData.projectLength}
                            onChange={e => setFormData(prev => ({ ...prev, projectLength: e.target.value as any }))}
                          />
                          <Input
                            label="Estimated Deadline"
                            type="date"
                            value={formData.deadline}
                            onChange={e => setFormData(prev => ({ ...prev, deadline: e.target.value }))}
                            error={errors.deadline}
                          />
                        </div>
                      </motion.div>
                    )}

                    {currentStep === 3 && (
                      <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="space-y-6 flex-1"
                      >
                        <div>
                          <h2 className="text-base font-bold text-gray-900 dark:text-white mb-1">Review & Publish</h2>
                          <p className="text-xs text-gray-400">Verify details before pushing the project live to freelancers.</p>
                        </div>

                        <div className="card bg-gray-50/50 dark:bg-white/[0.02] p-5 rounded-2xl border border-gray-100 dark:border-white/5 space-y-4">
                          <div>
                            <span className="text-[10px] text-brand-600 dark:text-brand-400 font-semibold uppercase tracking-wider bg-brand-50 dark:bg-brand-900/30 px-2 py-0.5 rounded">
                              {formData.category}
                            </span>
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-1.5">{formData.title || 'Untitled Project'}</h3>
                          </div>

                          <div className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3 whitespace-pre-wrap">
                            {formData.description || 'No description provided.'}
                          </div>

                          <div className="flex flex-wrap gap-1.5">
                            {formData.skills.map(skill => (
                              <Badge key={skill} variant="gray" className="text-[11px]">{skill}</Badge>
                            ))}
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-gray-100 dark:border-white/5">
                            <div>
                              <div className="text-[10px] text-gray-400 uppercase font-semibold">Budget</div>
                              <div className="text-sm font-bold text-gray-900 dark:text-white mt-0.5">
                                ${Number(formData.budgetMin).toLocaleString()} - ${Number(formData.budgetMax).toLocaleString()}
                                <span className="text-[10px] text-gray-400 font-normal">
                                  {formData.budgetType === 'hourly' ? '/hr' : ' Fixed'}
                                </span>
                              </div>
                            </div>
                            <div>
                              <div className="text-[10px] text-gray-400 uppercase font-semibold">Experience</div>
                              <div className="text-sm font-bold text-gray-900 dark:text-white mt-0.5 capitalize">{formData.experienceLevel}</div>
                            </div>
                            <div>
                              <div className="text-[10px] text-gray-400 uppercase font-semibold">Length</div>
                              <div className="text-sm font-bold text-gray-900 dark:text-white mt-0.5 capitalize">{formData.projectLength}</div>
                            </div>
                            <div>
                              <div className="text-[10px] text-gray-400 uppercase font-semibold">Deadline</div>
                              <div className="text-sm font-bold text-gray-900 dark:text-white mt-0.5">
                                {formData.deadline ? new Date(formData.deadline).toLocaleDateString() : 'N/A'}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 p-4 rounded-xl flex gap-3 text-xs">
                          <Info size={16} className="flex-shrink-0 mt-0.5" />
                          <p>
                            By publishing, this project will become visible to all registered freelancers matching the skills tags. You can review proposals and choose to message or hire them.
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Actions buttons */}
                  <div className="flex justify-between items-center mt-8 pt-4 border-t border-gray-100 dark:border-white/[0.06]">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handlePrev}
                      disabled={currentStep === 0 || isSubmitting}
                      className={currentStep === 0 ? 'opacity-0 pointer-events-none' : ''}
                      leftIcon={<ArrowLeft size={16} />}
                    >
                      Back
                    </Button>

                    {currentStep < steps.length - 1 ? (
                      <Button
                        type="button"
                        onClick={handleNext}
                        rightIcon={<ArrowRight size={16} />}
                      >
                        Next Step
                      </Button>
                    ) : (
                      <Button
                        type="submit"
                        variant="gradient"
                        loading={isSubmitting}
                        leftIcon={<Sparkles size={16} />}
                      >
                        Publish Project
                      </Button>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};
