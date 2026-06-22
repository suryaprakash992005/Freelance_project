import React from 'react';
import clsx from 'clsx';

type BadgeVariant = 'primary' | 'success' | 'warning' | 'danger' | 'gray' | 'purple';

const variantMap: Record<BadgeVariant, string> = {
  primary: 'badge-primary',
  success: 'badge-success',
  warning: 'badge-warning',
  danger: 'badge-danger',
  gray: 'badge-gray',
  purple: 'badge-purple',
};

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  dot?: boolean;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'gray',
  dot = false,
  className,
}) => {
  return (
    <span className={clsx('badge', variantMap[variant], className)}>
      {dot && (
        <span className={clsx(
          'w-1.5 h-1.5 rounded-full',
          variant === 'success' ? 'bg-emerald-500' :
          variant === 'warning' ? 'bg-amber-500' :
          variant === 'danger' ? 'bg-rose-500' :
          variant === 'primary' ? 'bg-brand-500' : 'bg-gray-400'
        )} />
      )}
      {children}
    </span>
  );
};

export const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
  const map: Record<string, { label: string; variant: BadgeVariant }> = {
    open: { label: 'Open', variant: 'success' },
    in_progress: { label: 'In Progress', variant: 'primary' },
    draft: { label: 'Draft', variant: 'gray' },
    review: { label: 'In Review', variant: 'warning' },
    completed: { label: 'Completed', variant: 'success' },
    cancelled: { label: 'Cancelled', variant: 'danger' },
    pending: { label: 'Pending', variant: 'warning' },
    accepted: { label: 'Accepted', variant: 'success' },
    rejected: { label: 'Rejected', variant: 'danger' },
    withdrawn: { label: 'Withdrawn', variant: 'gray' },
    submitted: { label: 'Submitted', variant: 'primary' },
    approved: { label: 'Approved', variant: 'success' },
    revision_requested: { label: 'Revision', variant: 'warning' },
  };
  const config = map[status] || { label: status, variant: 'gray' as BadgeVariant };
  return <Badge variant={config.variant} dot>{config.label}</Badge>;
};
