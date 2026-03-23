import { motion } from 'framer-motion';
import { useState, useId } from 'react';
import PropTypes from 'prop-types';

const HexagonSkill = ({ 
  icon, 
  name, 
  proficiency = 80, 
  size = 'medium',
  color = 'orange',
  description 
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const gradientId = useId();

  // Size configurations
  const sizeConfig = {
    large: { 
      class: 'hexagon-large', 
      icon: 'w-12 h-12', 
      text: 'text-sm',
      svgSize: 200,
      radius: 85,
      strokeWidth: 5
    },
    medium: { 
      class: 'hexagon-medium', 
      icon: 'w-9 h-9', 
      text: 'text-xs',
      svgSize: 160,
      radius: 65,
      strokeWidth: 4
    },
    small: { 
      class: 'hexagon-small', 
      icon: 'w-6 h-6', 
      text: 'text-[10px]',
      svgSize: 120,
      radius: 48,
      strokeWidth: 3
    }
  };

  const config = sizeConfig[size];
  const circumference = 2 * Math.PI * config.radius;
  const strokeDashoffset = circumference - (proficiency / 100) * circumference;

  // Color gradient based on proficiency level
  const getProficiencyGradient = (prof) => {
    if (prof >= 85) return 'from-orange-500 to-amber-500';
    if (prof >= 70) return 'from-amber-500 to-yellow-500';
    if (prof >= 55) return 'from-rose-400 to-orange-400';
    return 'from-stone-400 to-warm-gray-500';
  };

  // Level label based on proficiency
  const getLevel = (prof) => {
    if (prof >= 85) return { label: 'Expert', color: 'from-orange-500 to-amber-500' };
    if (prof >= 70) return { label: 'Advanced', color: 'from-amber-500 to-yellow-500' };
    if (prof >= 55) return { label: 'Skilled', color: 'from-rose-500 to-orange-500' };
    return { label: 'Learning', color: 'from-stone-500 to-warm-gray-500' };
  };

  const level = getLevel(proficiency);
  const segments = Math.ceil(proficiency / 20);

  // Gradient colors for SVG
  const gradientColors = {
    blue: ['#f97316', '#fb923c'], // Mapped to Orange
    purple: ['#fbbf24', '#f59e0b'], // Mapped to Amber
    pink: ['#f43f5e', '#fb7185'], // Rose
    green: ['#84cc16', '#a3e635'], // Lime/Green
    orange: ['#f97316', '#fb923c'],
    cyan: ['#f43f5e', '#fb7185'], // Mapped to Rose
    red: ['#ef4444', '#f87171'],
  };

  const [startColor, endColor] = gradientColors[color] || gradientColors.orange;

  return (
    <motion.div
      className="relative hexagon-tilt hexagon-container flex items-center justify-center"
      style={{ width: config.svgSize, height: config.svgSize }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ 
        scale: 1.1,
        rotateX: 6,
        rotateY: 6,
        z: 50
      }}
      transition={{ 
        type: 'spring',
        stiffness: 300,
        damping: 20
      }}
    >
      {/* Circular Progress Ring */}
      <svg 
        className="absolute inset-0 -rotate-90"
        width={config.svgSize}
        height={config.svgSize}
        style={{ overflow: 'visible' }}
      >
        {/* Gradient definition */}
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={startColor} />
            <stop offset="100%" stopColor={endColor} />
          </linearGradient>
        </defs>
        
        {/* Background circle */}
        <circle
          cx={config.svgSize / 2}
          cy={config.svgSize / 2}
          r={config.radius}
          stroke="rgba(255,255,255,0.1)"
          strokeWidth={config.strokeWidth}
          fill="none"
        />
        
        {/* Progress circle - animated on hover */}
        <motion.circle
          cx={config.svgSize / 2}
          cy={config.svgSize / 2}
          r={config.radius}
          stroke={`url(#${gradientId})`}
          strokeWidth={config.strokeWidth + 1}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ 
            strokeDashoffset: isHovered ? strokeDashoffset : circumference
          }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          style={{ filter: 'drop-shadow(0 0 6px rgba(99, 102, 241, 0.5))' }}
        />
      </svg>

      {/* Level Label - Top */}
      {(size === 'large' || size === 'medium') && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isHovered ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.3 }}
          className={`absolute -top-3 left-1/2 transform -translate-x-1/2
                      bg-gradient-to-r ${level.color}
                      text-white px-3 py-0.5 rounded-full
                      text-[10px] font-bold shadow-lg z-20
                      whitespace-nowrap`}
        >
          {level.label}
        </motion.div>
      )}

      {/* Main Hexagon */}
      <div className={`
        hexagon hexagon-glow ${config.class}
        bg-gradient-to-br ${getProficiencyGradient(proficiency)}
        backdrop-blur-lg
        border-2 border-white/40
        flex flex-col items-center justify-center
        cursor-pointer
        relative
        shadow-xl
      `}>
        {/* Icon */}
        <motion.img
          src={icon}
          alt={name}
          className={`${config.icon} mb-1 drop-shadow-lg object-contain`}
          animate={isHovered ? { rotate: 360, scale: 1.15 } : { rotate: 0, scale: 1 }}
          transition={{ duration: 0.6 }}
          loading="lazy"
        />

        {/* Skill Name */}
        <p className={`
          text-white font-bold text-center px-1
          ${config.text}
          drop-shadow-md leading-tight
        `}>
          {name}
        </p>

        {/* Progress Dots (5 segments) - for large/medium */}
        {(size === 'large' || size === 'medium') && (
          <div className="flex gap-1 mt-1.5">
            {[1, 2, 3, 4, 5].map((dot) => (
              <motion.div
                key={dot}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: dot * 0.08 }}
                className={`
                  ${size === 'large' ? 'w-2 h-2' : 'w-1.5 h-1.5'} rounded-full
                  ${dot <= segments 
                    ? 'bg-white shadow-[0_0_6px_rgba(255,255,255,0.8)]' 
                    : 'bg-white/30'
                  }
                  transition-all duration-300
                `}
              />
            ))}
          </div>
        )}

        {/* Tooltip */}
        <div className="hexagon-tooltip">
          {description || `${name} - ${proficiency}% proficiency`}
        </div>
      </div>

      {/* Percentage Badge - Bottom (shows on hover) */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={isHovered ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
        transition={{ duration: 0.3, type: 'spring', stiffness: 400 }}
        className={`absolute -bottom-4 left-1/2 transform -translate-x-1/2
                    bg-white text-gray-900 
                    ${size === 'large' ? 'px-4 py-1.5 text-sm' : 'px-3 py-1 text-xs'}
                    rounded-full font-bold shadow-xl z-20
                    border-2 border-gray-100`}
      >
        {proficiency}%
      </motion.div>

      {/* Glow ring on hover */}
      <motion.div
        className="absolute inset-0 -z-10 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={isHovered ? { opacity: 1 } : { opacity: 0 }}
      >
        <div className={`
          hexagon ${config.class}
          bg-gradient-to-br ${getProficiencyGradient(proficiency)}
          blur-xl opacity-70
        `} />
      </motion.div>
    </motion.div>
  );
};

HexagonSkill.propTypes = {
  icon: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  proficiency: PropTypes.number,
  size: PropTypes.oneOf(['large', 'medium', 'small']),
  color: PropTypes.oneOf(['blue', 'purple', 'pink', 'green', 'orange', 'cyan', 'red']),
  description: PropTypes.string,
};

export default HexagonSkill;
