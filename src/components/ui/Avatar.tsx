import React from 'react';
import clsx from 'clsx';

interface AvatarProps {
  src?: string;
  name: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  online?: boolean;
  className?: string;
}

const sizeMap = {
  xs: 'w-6 h-6 text-[10px]',
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-16 h-16 text-xl',
  '2xl': 'w-24 h-24 text-3xl',
};

const onlineSizeMap = {
  xs: 'w-1.5 h-1.5 bottom-0 right-0',
  sm: 'w-2 h-2 bottom-0 right-0',
  md: 'w-2.5 h-2.5 bottom-0.5 right-0.5',
  lg: 'w-3 h-3 bottom-0.5 right-0.5',
  xl: 'w-3.5 h-3.5 bottom-1 right-1',
  '2xl': 'w-4 h-4 bottom-1 right-1',
};

function getInitials(name: string): string {
  return name
    .split(' ')
    .map(n => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

function getGradient(name: string): string {
  const gradients = [
    'from-brand-400 to-violet-600',
    'from-pink-400 to-rose-600',
    'from-emerald-400 to-teal-600',
    'from-amber-400 to-orange-600',
    'from-blue-400 to-cyan-600',
    'from-purple-400 to-indigo-600',
  ];
  const idx = name.charCodeAt(0) % gradients.length;
  return gradients[idx];
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  name,
  size = 'md',
  online,
  className,
}) => {
  return (
    <div className={clsx('relative flex-shrink-0', className)}>
      {src ? (
        <img
          src={src}
          alt={name}
          className={clsx('avatar', sizeMap[size])}
        />
      ) : (
        <div className={clsx(
          'avatar bg-gradient-to-br',
          getGradient(name),
          sizeMap[size]
        )}>
          {getInitials(name)}
        </div>
      )}
      {online !== undefined && (
        <span
          className={clsx(
            'absolute rounded-full border-2 border-white dark:border-surface-dark-2',
            onlineSizeMap[size],
            online ? 'bg-emerald-500' : 'bg-gray-400'
          )}
        />
      )}
    </div>
  );
};
