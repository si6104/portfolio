import { motion } from 'framer-motion';
import PropTypes from 'prop-types';

function Skeleton({ className = '', variant = 'text' }) {
  const baseClasses = 'animate-pulse bg-gray-200 dark:bg-gray-700 rounded';

  const variantClasses = {
    text: 'h-4 w-full',
    title: 'h-6 w-3/4',
    avatar: 'h-12 w-12 rounded-full',
    card: 'h-48 w-full rounded-xl',
    button: 'h-10 w-24 rounded-lg',
    badge: 'h-6 w-16 rounded-full',
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    />
  );
}

Skeleton.propTypes = {
  className: PropTypes.string,
  variant: PropTypes.oneOf(['text', 'title', 'avatar', 'card', 'button', 'badge']),
};

// Skeleton for GitHub repo card
export function RepoCardSkeleton() {
  return (
    <div className="card p-6 space-y-4">
      <div className="flex items-start justify-between">
        <Skeleton variant="title" className="w-1/2" />
        <Skeleton variant="badge" />
      </div>
      <div className="space-y-2">
        <Skeleton variant="text" />
        <Skeleton variant="text" className="w-3/4" />
      </div>
      <div className="flex gap-4">
        <Skeleton variant="badge" />
        <Skeleton variant="badge" />
        <Skeleton variant="badge" />
      </div>
    </div>
  );
}

// Skeleton for GitHub stats
export function StatsSkeleton() {
  return (
    <div className="flex gap-4 md:gap-8">
      {[1, 2, 3].map((i) => (
        <div key={i} className="text-center">
          <Skeleton className="h-8 w-16 mx-auto mb-2" />
          <Skeleton className="h-4 w-20" />
        </div>
      ))}
    </div>
  );
}

// Skeleton for project card
export function ProjectCardSkeleton() {
  return (
    <div className="card overflow-hidden">
      <Skeleton variant="card" className="h-48" />
      <div className="p-6 space-y-4">
        <Skeleton variant="title" />
        <div className="space-y-2">
          <Skeleton variant="text" />
          <Skeleton variant="text" className="w-2/3" />
        </div>
        <div className="flex gap-2">
          <Skeleton variant="badge" />
          <Skeleton variant="badge" />
          <Skeleton variant="badge" />
        </div>
      </div>
    </div>
  );
}

export default Skeleton;
