/**
 * Performance Configuration
 * Centralized settings for optimizing scroll and animation performance
 */

export const PERFORMANCE_CONFIG = {
  // Animation settings
  ANIMATION: {
    // Use reduced durations for better perceived performance
    DURATION_FAST: 0.2,
    DURATION_NORMAL: 0.4,
    DURATION_SLOW: 0.6,
    
    // Stagger delays for sequential animations
    STAGGER_DELAY: 0.05,
    
    // Max simultaneous animations before throttling
    MAX_CONCURRENT: 5,
  },

  // Scroll settings
  SCROLL: {
    // Lenis smooth scroll configuration
    LENIS_DURATION: 0.8, // How long scroll animations take
    LENIS_EASING: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    WHEEL_MULTIPLIER: 1.0, // Mouse wheel sensitivity
    TOUCH_MULTIPLIER: 2, // Touch scroll sensitivity
    NAVIGATION_OFFSET: -80, // Offset for fixed navbar
  },

  // Canvas/Particle settings
  PARTICLES: {
    COUNT: 15, // Reduced from 40 for better performance
    FPS_TARGET: 30, // Lower FPS for background elements
    MAX_CONNECTION_DISTANCE: 120,
    OPACITY: 0.5,
  },

  // Intersection Observer settings
  OBSERVER: {
    THRESHOLD: 0.1, // How much of element must be visible
    ROOT_MARGIN: '0px 0px -50px 0px', // Trigger slightly before in view
  },

  // Performance thresholds
  THRESHOLDS: {
    MIN_FPS: 55, // Target minimum FPS
    MAX_BUNDLE_SIZE_KB: 500, // Target max bundle size
    MAX_DOM_ELEMENTS: 1500,
    MAX_DOM_DEPTH: 15,
  },

  // Feature flags for performance testing
  FEATURES: {
    ENABLE_PARTICLES: true, // Can disable for testing
    ENABLE_FLOATING_ANIMATIONS: true,
    ENABLE_HOVER_EFFECTS: true,
    ENABLE_SCROLL_ANIMATIONS: true,
  },
};

export default PERFORMANCE_CONFIG;
