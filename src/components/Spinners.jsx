import { motion } from 'framer-motion';
import PropTypes from 'prop-types';

// Circular Spinner
export function CircularSpinner({ size = 'md', color = 'primary' }) {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  const colors = {
    primary: 'text-primary-500',
    white: 'text-white',
    gray: 'text-gray-600 dark:text-gray-400',
  };

  return (
    <svg
      className={`animate-spin ${sizes[size]} ${colors[color]}`}
      viewBox="0 0 24 24"
      fill="none"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
}

CircularSpinner.propTypes = {
  size: PropTypes.oneOf(['sm', 'md', 'lg', 'xl']),
  color: PropTypes.oneOf(['primary', 'white', 'gray']),
};

// Dots Spinner
export function DotsSpinner({ color = 'primary' }) {
  const colors = {
    primary: 'bg-primary-500',
    white: 'bg-white',
    gray: 'bg-gray-600 dark:bg-gray-400',
  };

  return (
    <div className="flex gap-1.5">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className={`w-2.5 h-2.5 rounded-full ${colors[color]}`}
          animate={{
            y: [0, -8, 0],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 0.6,
            repeat: Infinity,
            delay: i * 0.15,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

DotsSpinner.propTypes = {
  color: PropTypes.oneOf(['primary', 'white', 'gray']),
};

// Pulse Spinner
export function PulseSpinner({ size = 'md', color = 'primary' }) {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  const colors = {
    primary: 'bg-primary-500',
    secondary: 'bg-secondary-500',
    accent: 'bg-accent-500',
  };

  return (
    <div className={`relative ${sizes[size]}`}>
      <div
        className={`absolute inset-0 ${colors[color]} rounded-full animate-ping opacity-75`}
      />
      <div className={`relative ${colors[color]} rounded-full w-full h-full`} />
    </div>
  );
}

PulseSpinner.propTypes = {
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  color: PropTypes.oneOf(['primary', 'secondary', 'accent']),
};

// Progress Bar
export function ProgressBar({ progress = 0, className = '', showPercentage = false }) {
  return (
    <div className={`w-full ${className}`}>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="bg-gradient-to-r from-primary-500 to-secondary-500 h-full rounded-full"
        />
      </div>
      {showPercentage && (
        <span className="text-sm text-gray-600 dark:text-gray-400 mt-1 block text-right">
          {Math.round(progress)}%
        </span>
      )}
    </div>
  );
}

ProgressBar.propTypes = {
  progress: PropTypes.number,
  className: PropTypes.string,
  showPercentage: PropTypes.bool,
};

// Full Page Loader
export function PageLoader({ text = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
      <CircularSpinner size="lg" />
      <p className="text-gray-600 dark:text-gray-400 animate-pulse">{text}</p>
    </div>
  );
}

PageLoader.propTypes = {
  text: PropTypes.string,
};

// Skeleton shimmer base component
export function SkeletonBox({ className = '', rounded = 'md' }) {
  const roundedClasses = {
    none: '',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl',
    full: 'rounded-full',
  };

  return (
    <div
      className={`animate-pulse bg-gray-200 dark:bg-gray-700 ${roundedClasses[rounded]} ${className}`}
    />
  );
}

SkeletonBox.propTypes = {
  className: PropTypes.string,
  rounded: PropTypes.oneOf(['none', 'sm', 'md', 'lg', 'xl', 'full']),
};
