import React from 'react';
import clsx from 'clsx';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

const paddingMap = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

export const Card: React.FC<CardProps> = ({
  children,
  className,
  hover = false,
  padding = 'md',
  onClick,
}) => {
  const Comp = hover ? motion.div : 'div';
  const hoverProps = hover
    ? { whileHover: { y: -2 }, transition: { duration: 0.2 } }
    : {};

  return (
    <Comp
      className={clsx(
        'card',
        paddingMap[padding],
        hover && 'cursor-pointer transition-shadow duration-300 hover:shadow-card-hover',
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
      {...hoverProps}
    >
      {children}
    </Comp>
  );
};

interface StatCardProps {
  label: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon: React.ReactNode;
  iconColor?: string;
  trend?: 'up' | 'down' | 'neutral';
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  change,
  changeLabel,
  icon,
  iconColor = 'bg-brand-100 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400',
  trend = 'neutral',
}) => {
  const trendColor = {
    up: 'text-emerald-600 dark:text-emerald-400',
    down: 'text-rose-600 dark:text-rose-400',
    neutral: 'text-gray-500 dark:text-gray-400',
  };

  return (
    <motion.div
      className="stat-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex items-center justify-between">
        <div className={clsx('p-2.5 rounded-xl', iconColor)}>
          {icon}
        </div>
        {change !== undefined && (
          <span className={clsx('text-xs font-medium flex items-center gap-1', trendColor[trend])}>
            {trend === 'up' ? '↑' : trend === 'down' ? '↓' : ''}
            {Math.abs(change)}%
          </span>
        )}
      </div>
      <div>
        <div className="text-2xl font-bold text-gray-900 dark:text-white">{value}</div>
        <div className="text-sm text-gray-500 dark:text-gray-400">{label}</div>
        {changeLabel && (
          <div className="text-xs text-gray-400 dark:text-gray-500 mt-1">{changeLabel}</div>
        )}
      </div>
    </motion.div>
  );
};
