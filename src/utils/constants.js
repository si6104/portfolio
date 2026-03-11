/**
 * Application constants
 */

// Site configuration
export const SITE_CONFIG = {
  name: 'Sai Trivedi',
  title: 'Sai Trivedi | Full-Stack Developer & Cloud Enthusiast',
  description:
    'Portfolio of Sai Trivedi - A passionate Full-Stack Developer specializing in React, Python, Java, and Cloud Technologies.',
  url: 'https://saitrivedi.netlify.app',
  email: 'saitrivedi61@gmail.com',
  location: 'Oshawa, ON, Canada',
};

// Social links
export const SOCIAL_LINKS = {
  github: 'https://github.com/si6104',
  linkedin: 'https://linkedin.com/in/saitrivedi',
  email: 'mailto:saitrivedi61@gmail.com',
};

// Navigation items
export const NAV_ITEMS = [
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'GitHub', href: '#github' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

// Theme colors
export const COLORS = {
  primary: '#3b82f6',
  secondary: '#8b5cf6',
  accent: '#10b981',
  dark: '#0f172a',
  light: '#ffffff',
};

// Breakpoints (matching Tailwind)
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
};

// API endpoints
export const API = {
  github: {
    user: 'https://api.github.com/users/si6104',
    repos: 'https://api.github.com/users/si6104/repos',
  },
};

// Animation durations (in ms)
export const ANIMATION_DURATION = {
  fast: 150,
  normal: 300,
  slow: 500,
  verySlow: 1000,
};

// Typing effect configuration
export const TYPING_CONFIG = {
  roles: ['Full-Stack Developer', 'Cloud Enthusiast', 'Problem Solver'],
  typingSpeed: 80,
  deletingSpeed: 40,
  pauseTime: 2500,
};

// Skills data
export const SKILLS = {
  frontend: [
    { name: 'React', level: 85 },
    { name: 'JavaScript', level: 90 },
    { name: 'HTML5', level: 95 },
    { name: 'CSS3', level: 90 },
    { name: 'Tailwind CSS', level: 85 },
  ],
  backend: [
    { name: 'Python', level: 85 },
    { name: 'Java', level: 80 },
    { name: 'Node.js', level: 75 },
    { name: 'Spring Boot', level: 70 },
    { name: 'Django', level: 75 },
    { name: 'Flask', level: 80 },
  ],
  database: [
    { name: 'MySQL', level: 85 },
    { name: 'PostgreSQL', level: 80 },
    { name: 'MongoDB', level: 75 },
  ],
  cloud: [
    { name: 'AWS', level: 70 },
    { name: 'Azure', level: 65 },
    { name: 'Netlify', level: 85 },
    { name: 'Docker', level: 70 },
  ],
  tools: [
    { name: 'Git', level: 90 },
    { name: 'GitHub', level: 90 },
    { name: 'REST APIs', level: 85 },
    { name: 'CI/CD', level: 70 },
    { name: 'Agile', level: 80 },
  ],
};

// Experience data
export const EXPERIENCES = [
  {
    id: 1,
    title: 'Sales Stock Associate',
    company: 'Walmart Canada',
    duration: 'Oct 2023 - Present',
    location: 'Oshawa, ON',
    icon: '🛒',
    achievements: [
      'Managed inventory for multiple departments with 99% accuracy',
      'Collaborated with team members to optimize stock organization',
      'Assisted customers with product inquiries and recommendations',
    ],
  },
  {
    id: 2,
    title: 'Customer Service Associate',
    company: 'Booster Juice',
    duration: 'May 2024 - Aug 2024',
    location: 'Oshawa, ON',
    icon: '🥤',
    achievements: [
      'Delivered exceptional customer service in fast-paced environment',
      'Prepared beverages following precise recipes and quality standards',
      'Handled cash transactions and maintained accurate till records',
    ],
  },
  {
    id: 3,
    title: 'Sales Associate',
    company: 'Bath and Body Works',
    duration: 'Aug 2023 - Dec 2023',
    location: 'Oshawa, ON',
    icon: '🛍️',
    achievements: [
      'Provided personalized product recommendations to customers',
      'Achieved sales targets through effective communication skills',
      'Maintained visual merchandising standards',
    ],
  },
];

// Project categories
export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
];
