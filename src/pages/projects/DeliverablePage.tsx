import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FolderOpen, Paperclip, Send, CheckCircle2, Clock, AlertTriangle,
  ArrowLeft, PlusCircle, Check, Play, FileDown, ShieldCheck, Sparkles, X
} from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Button } from '../../components/ui/Button';
import { Badge, StatusBadge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { Input, Textarea } from '../../components/ui/Input';
import { mockProjects, mockDeliverables } from '../../data/mockData';
import { useAuth } from '../../contexts/AuthContext';
import { Deliverable, Attachment } from '../../types';

export const DeliverablePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { role } = useAuth();
  
  // Find project
  const project = mockProjects.find(p => p.id === id) || mockProjects[0];
  
  // Filter deliverables for this project
  const [deliverables, setDeliverables] = useState<Deliverable[]>(
    mockDeliverables.filter(d => d.projectId === project.id)
  );

  // States for submission
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [activeDeliverable, setActiveDeliverable] = useState<Deliverable | null>(null);
  const [submissionNotes, setSubmissionNotes] = useState('');
  const [fileNameInput, setFileNameInput] = useState('');

  // States for client review
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [reviewNotes, setReviewNotes] = useState('');
  const [isApproveMode, setIsApproveMode] = useState(true);

  // Handlers for submission (Freelancer)
  const openSubmitModal = (d: Deliverable) => {
    setActiveDeliverable(d);
    setSubmissionNotes('');
    setFileNameInput('');
    setSubmitModalOpen(true);
  };

  const handleSubmittingDeliverable = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeDeliverable) return;

    const dummyFile: Attachment = {
      id: `file_${Date.now()}`,
      name: fileNameInput.trim() || 'submission_source_code.zip',
      size: 1048576 * (Math.floor(Math.random() * 20) + 1), // 1-20 MB
      type: 'application/zip',
      url: '#'
    };

    setDeliverables(prev =>
      prev.map(d =>
        d.id === activeDeliverable.id
          ? {
              ...d,
              status: 'submitted' as const,
              submittedAt: new Date().toISOString().split('T')[0],
              description: submissionNotes || d.description,
              files: [...d.files, dummyFile]
            }
          : d
      )
    );

    setSubmitModalOpen(false);
    setActiveDeliverable(null);
  };

  // Handlers for review (Client)
  const openReviewModal = (d: Deliverable, approve: boolean) => {
    setActiveDeliverable(d);
    setIsApproveMode(approve);
    setReviewNotes('');
    setReviewModalOpen(true);
  };

  const handleReviewDeliverable = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeDeliverable) return;

    setDeliverables(prev =>
      prev.map(d =>
        d.id === activeDeliverable.id
          ? {
              ...d,
              status: isApproveMode ? ('approved' as const) : ('revision_requested' as const),
              revisionNotes: isApproveMode ? '' : reviewNotes
            }
          : d
      )
    );

    setReviewModalOpen(false);
    setActiveDeliverable(null);
  };

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-brand-600 dark:hover:text-brand-400 transition-colors mb-3"
        >
          <ArrowLeft size={14} /> Back
        </button>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="section-title">Project Deliverables</h1>
            <p className="section-subtitle mt-1">Track milestones, submit files, and approve contract releases.</p>
          </div>
          <div className="bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/5 px-4 py-2 rounded-xl text-xs flex items-center gap-3">
            <div>
              <span className="text-gray-400 block font-medium">Project Name:</span>
              <span className="font-bold text-gray-800 dark:text-gray-200">{project.title}</span>
            </div>
            <StatusBadge status={project.status} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Deliverables List (Main column) */}
        <div className="lg:col-span-2 space-y-6">
          {deliverables.length === 0 ? (
            <div className="card p-12 text-center flex flex-col items-center justify-center">
              <CheckCircle2 size={36} className="text-gray-300 mb-3" />
              <h3 className="text-base font-semibold text-gray-850 dark:text-white">No deliverables scheduled</h3>
              <p className="text-xs text-gray-400 mt-1">Milestones are set up when accepting proposals.</p>
            </div>
          ) : (
            deliverables.map((deliv, idx) => (
              <div key={deliv.id} className="card p-6 border border-gray-100 dark:border-white/[0.05]">
                {/* Top Metas */}
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 flex items-center justify-center font-bold text-xs">
                      #{idx + 1}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-gray-900 dark:text-white">{deliv.title}</h3>
                      <p className="text-xs text-gray-400 mt-0.5">Due date: {new Date(deliv.dueDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {deliv.submittedAt && (
                      <span className="text-[10px] text-gray-400 mr-1 bg-gray-100 dark:bg-white/5 px-2 py-0.5 rounded">
                        Submitted: {new Date(deliv.submittedAt).toLocaleDateString()}
                      </span>
                    )}
                    <StatusBadge status={deliv.status} />
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4 whitespace-pre-line">
                  {deliv.description}
                </p>

                {/* Revision Notes if Requested */}
                {deliv.status === 'revision_requested' && deliv.revisionNotes && (
                  <div className="bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 rounded-xl p-4 mb-4 flex gap-3 text-xs">
                    <AlertTriangle size={16} className="flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold block mb-0.5">Revision Requested:</span>
                      <p className="leading-relaxed">{deliv.revisionNotes}</p>
                    </div>
                  </div>
                )}

                {/* Attachments Section */}
                {deliv.files.length > 0 && (
                  <div className="mb-4">
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Submitted Assets</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {deliv.files.map(file => (
                        <div
                          key={file.id}
                          className="flex items-center justify-between p-2.5 bg-gray-50 dark:bg-white/[0.02] border border-gray-100 dark:border-white/[0.05] rounded-xl text-xs"
                        >
                          <span className="flex items-center gap-2 truncate text-gray-700 dark:text-gray-300">
                            <Paperclip size={13} className="text-gray-400 flex-shrink-0" />
                            <span className="truncate">{file.name}</span>
                          </span>
                          <span className="text-[10px] text-gray-400 font-medium whitespace-nowrap ml-2">
                            {(file.size / 1024 / 1024).toFixed(1)} MB
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Footers depending on role & status */}
                <div className="pt-4 border-t border-gray-50 dark:border-white/5 flex items-center justify-end gap-2">
                  {/* Freelancer actions */}
                  {role === 'freelancer' && (deliv.status === 'pending' || deliv.status === 'revision_requested') && (
                    <Button
                      variant="primary"
                      size="sm"
                      leftIcon={<PlusCircle size={14} />}
                      onClick={() => openSubmitModal(deliv)}
                    >
                      Submit Work
                    </Button>
                  )}

                  {/* Client actions */}
                  {role === 'client' && deliv.status === 'submitted' && (
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20"
                        leftIcon={<AlertTriangle size={14} />}
                        onClick={() => openReviewModal(deliv, false)}
                      >
                        Request Revision
                      </Button>
                      <Button
                        variant="success"
                        size="sm"
                        leftIcon={<Check size={14} />}
                        onClick={() => openReviewModal(deliv, true)}
                      >
                        Approve Milestone
                      </Button>
                    </div>
                  )}

                  {deliv.status === 'approved' && (
                    <span className="text-emerald-500 text-xs font-semibold flex items-center gap-1 bg-emerald-50 dark:bg-emerald-950/20 px-2.5 py-1 rounded-xl">
                      <ShieldCheck size={14} /> Milestone Paid & Completed
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Client / Project summary info (Sidebar) */}
        <div className="lg:col-span-1 space-y-6">
          <div className="card p-6">
            <h3 className="text-base font-bold text-gray-900 dark:text-white mb-4">Project Overview</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Avatar src={project.client.avatar} name={project.client.name} size="md" />
                <div>
                  <div className="text-sm font-semibold text-gray-800 dark:text-gray-200">{project.client.name}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{project.client.location}</div>
                </div>
              </div>

              <div className="divider" />

              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-400">Total Budget:</span>
                  <span className="font-bold text-gray-800 dark:text-gray-200">
                    ${project.budget.min.toLocaleString()} - ${project.budget.max.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Budget Type:</span>
                  <span className="font-bold text-gray-800 dark:text-gray-200 capitalize">{project.budget.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Category:</span>
                  <span className="font-bold text-gray-800 dark:text-gray-200">{project.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Deadline:</span>
                  <span className="font-bold text-gray-850 dark:text-gray-200">
                    {new Date(project.deadline).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Freelancer Submit Modal */}
      {submitModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSubmitModalOpen(false)} />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="card p-6 max-w-md w-full relative z-10"
          >
            <button
              onClick={() => setSubmitModalOpen(false)}
              className="absolute top-4 right-4 btn btn-ghost p-1.5 rounded-lg text-gray-400 hover:text-gray-600"
            >
              <X size={16} />
            </button>
            <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1">Submit Milestone Work</h3>
            <p className="text-xs text-gray-450 mb-4">Attach files or links for the client to review this deliverable.</p>

            <form onSubmit={handleSubmittingDeliverable} className="space-y-4">
              <Input
                label="Submission File Name"
                placeholder="e.g. source_code_v1.zip, final_design.fig"
                value={fileNameInput}
                onChange={e => setFileNameInput(e.target.value)}
                required
              />
              <Textarea
                label="Submission Message / Notes"
                placeholder="Describe what you completed, notes for deployment or design features..."
                value={submissionNotes}
                onChange={e => setSubmissionNotes(e.target.value)}
                required
              />
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setSubmitModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary">
                  Submit Deliverable
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Client Review Modal (Approve or Reject/Revision) */}
      {reviewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setReviewModalOpen(false)} />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="card p-6 max-w-md w-full relative z-10"
          >
            <button
              onClick={() => setReviewModalOpen(false)}
              className="absolute top-4 right-4 btn btn-ghost p-1.5 rounded-lg text-gray-400 hover:text-gray-600"
            >
              <X size={16} />
            </button>
            <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1">
              {isApproveMode ? 'Approve Deliverable' : 'Request Revisions'}
            </h3>
            <p className="text-xs text-gray-400 mb-4">
              {isApproveMode
                ? 'Approving releases the escrow milestone funds to the freelancer.'
                : 'Brief the freelancer on what changes need to be made before resubmission.'}
            </p>

            <form onSubmit={handleReviewDeliverable} className="space-y-4">
              <Textarea
                label={isApproveMode ? 'Optional Review Message' : 'Revision Instructions'}
                placeholder={
                  isApproveMode
                    ? 'e.g. Great job! The dashboard looks excellent.'
                    : 'Provide clear items that need fixing or updates...'
                }
                value={reviewNotes}
                onChange={e => setReviewNotes(e.target.value)}
                required={!isApproveMode}
              />
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setReviewModalOpen(false)}>
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant={isApproveMode ? 'success' : 'danger'}
                >
                  {isApproveMode ? 'Approve & Release Funds' : 'Send Revision Request'}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </DashboardLayout>
  );
};
