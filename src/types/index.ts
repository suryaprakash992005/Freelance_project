// ============================================
// CORE TYPES & INTERFACES
// ============================================

export type UserRole = 'client' | 'freelancer';
export type ThemeMode = 'light' | 'dark';
export type ProjectStatus = 'draft' | 'open' | 'in_progress' | 'review' | 'completed' | 'cancelled';
export type ProposalStatus = 'pending' | 'accepted' | 'rejected' | 'withdrawn';
export type DeliverableStatus = 'pending' | 'submitted' | 'approved' | 'revision_requested';
export type MessageType = 'text' | 'file' | 'image';

// ============================================
// USER
// ============================================
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: UserRole;
  joinedAt: string;
  isVerified: boolean;
  location?: string;
  bio?: string;
}

export interface FreelancerProfile extends User {
  role: 'freelancer';
  title: string;
  skills: string[];
  hourlyRate: number;
  portfolio: PortfolioItem[];
  experience: ExperienceItem[];
  rating: number;
  reviewCount: number;
  totalEarned: number;
  completedProjects: number;
  successRate: number;
  responseTime: string;
  isOnline: boolean;
  level: 'Rising Talent' | 'Top Rated' | 'Top Rated Plus' | 'Expert';
}

export interface ClientProfile extends User {
  role: 'client';
  companyName?: string;
  companySize?: string;
  industry?: string;
  postedProjects: number;
  totalSpent: number;
  hireRate: number;
}

// ============================================
// PROJECT
// ============================================
export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  skills: string[];
  budget: {
    min: number;
    max: number;
    type: 'fixed' | 'hourly';
  };
  deadline: string;
  status: ProjectStatus;
  clientId: string;
  client: {
    name: string;
    avatar?: string;
    rating: number;
    location: string;
    totalSpent: string;
  };
  proposalCount: number;
  createdAt: string;
  attachments?: Attachment[];
  isFeatured?: boolean;
  isUrgent?: boolean;
  experienceLevel: 'entry' | 'intermediate' | 'expert';
  projectLength: 'short' | 'medium' | 'long';
}

// ============================================
// PROPOSAL
// ============================================
export interface Proposal {
  id: string;
  projectId: string;
  projectTitle: string;
  freelancerId: string;
  freelancer: FreelancerProfile;
  coverLetter: string;
  bidAmount: number;
  estimatedDays: number;
  status: ProposalStatus;
  submittedAt: string;
  milestones?: Milestone[];
}

// ============================================
// DELIVERABLE
// ============================================
export interface Deliverable {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: DeliverableStatus;
  submittedAt?: string;
  dueDate: string;
  files: Attachment[];
  revisionNotes?: string;
  milestoneNumber: number;
}

export interface Milestone {
  id: string;
  title: string;
  amount: number;
  dueDate: string;
  status: 'pending' | 'active' | 'completed';
}

// ============================================
// MESSAGING
// ============================================
export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  type: MessageType;
  timestamp: string;
  isRead: boolean;
  attachment?: Attachment;
}

export interface Conversation {
  id: string;
  participants: User[];
  lastMessage: Message;
  unreadCount: number;
  projectId?: string;
  projectTitle?: string;
}

// ============================================
// SHARED
// ============================================
export interface Attachment {
  id: string;
  name: string;
  size: number;
  type: string;
  url: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
  link?: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  startDate: string;
  endDate?: string;
  description: string;
  isCurrent: boolean;
}

export interface Review {
  id: string;
  reviewerId: string;
  reviewer: User;
  revieweeId: string;
  rating: number;
  comment: string;
  projectTitle: string;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  projectCount: number;
  color: string;
  gradient: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'proposal' | 'message' | 'project' | 'payment' | 'review' | 'system';
  title: string;
  description: string;
  isRead: boolean;
  createdAt: string;
  link?: string;
}

export interface StatCard {
  id: string;
  label: string;
  value: string | number;
  change: number;
  changeLabel: string;
  trend: 'up' | 'down' | 'neutral';
  icon: string;
  color: string;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  secondary?: number;
}

export interface FilterState {
  search: string;
  category: string;
  budgetMin: number;
  budgetMax: number;
  skills: string[];
  sortBy: 'newest' | 'budget_high' | 'budget_low' | 'proposals';
  experienceLevel: string;
  projectLength: string;
}
