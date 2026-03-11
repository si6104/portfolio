import { motion } from 'framer-motion';
import PropTypes from 'prop-types';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1]
    }
  }
};

const lineVariants = {
  hidden: { width: 0, opacity: 0 },
  visible: { 
    width: '80px', 
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1]
    }
  }
};

function SectionTitle({ title, subtitle, highlight }) {
  // Split title to highlight specific word
  const renderTitle = () => {
    if (highlight) {
      const parts = title.split(highlight);
      return (
        <>
          {parts[0]}
          <span className="gradient-text">{highlight}</span>
          {parts[1]}
        </>
      );
    }
    return title;
  };

  return (
    <div 
      className="text-center mb-12 md:mb-16"
    >
      <h2
        className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4"
      >
        {renderTitle()}
      </h2>
      {subtitle && (
        <p
          className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto"
        >
          {subtitle}
        </p>
      )}

      {/* Decorative Line */}
      <div
        className="h-1 w-20 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto mt-6 rounded-full"
      />
    </div>
  );
}

SectionTitle.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  highlight: PropTypes.string,
};

export default SectionTitle;
