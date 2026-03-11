import { motion } from 'framer-motion';
import PropTypes from 'prop-types';
import { CircularSpinner } from './Spinners';

function LoadingButton({
  children,
  isLoading = false,
  onClick,
  disabled = false,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  loadingText,
  className = '',
  type = 'button',
  ...props
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed';

  const variants = {
    primary:
      'bg-primary-500 hover:bg-primary-600 text-white disabled:bg-primary-400 focus:ring-primary-500',
    secondary:
      'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 disabled:bg-gray-100 dark:disabled:bg-gray-800 focus:ring-gray-500',
    outline:
      'border-2 border-primary-500 text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 disabled:border-primary-300 disabled:text-primary-300 focus:ring-primary-500',
    ghost:
      'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white focus:ring-gray-500',
    danger:
      'bg-red-500 hover:bg-red-600 text-white disabled:bg-red-400 focus:ring-red-500',
    success:
      'bg-green-500 hover:bg-green-600 text-white disabled:bg-green-400 focus:ring-green-500',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm rounded-md',
    md: 'px-5 py-2.5 text-base rounded-lg',
    lg: 'px-6 py-3 text-lg rounded-lg',
    xl: 'px-8 py-4 text-xl rounded-xl',
  };

  const spinnerSizes = {
    sm: 'sm',
    md: 'sm',
    lg: 'md',
    xl: 'md',
  };

  const spinnerColors = {
    primary: 'white',
    secondary: 'gray',
    outline: 'primary',
    ghost: 'gray',
    danger: 'white',
    success: 'white',
  };

  return (
    <motion.button
      type={type}
      whileHover={{ scale: disabled || isLoading ? 1 : 1.02 }}
      whileTap={{ scale: disabled || isLoading ? 1 : 0.98 }}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {isLoading ? (
        <>
          <CircularSpinner size={spinnerSizes[size]} color={spinnerColors[variant]} />
          <span>{loadingText || (typeof children === 'string' ? `${children}...` : 'Loading...')}</span>
        </>
      ) : (
        <>
          {Icon && <Icon size={size === 'sm' ? 16 : size === 'lg' ? 24 : 20} />}
          {children}
        </>
      )}
    </motion.button>
  );
}

LoadingButton.propTypes = {
  children: PropTypes.node.isRequired,
  isLoading: PropTypes.bool,
  onClick: PropTypes.func,
  disabled: PropTypes.bool,
  variant: PropTypes.oneOf(['primary', 'secondary', 'outline', 'ghost', 'danger', 'success']),
  size: PropTypes.oneOf(['sm', 'md', 'lg', 'xl']),
  icon: PropTypes.elementType,
  loadingText: PropTypes.string,
  className: PropTypes.string,
  type: PropTypes.string,
};

export default LoadingButton;
