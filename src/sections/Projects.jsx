import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import SectionTitle from '../components/SectionTitle';
import ProjectCard from '../components/ProjectCard';
import ScrollReveal from '../components/ScrollReveal';

// Project data
const projects = [
  {
    id: 1,
    title: 'MovieLog',
    description:
      'Dynamic serverless movie collection application with headless CMS integration. Features real-time movie data fetching and personalized collections.',
    image: null,
    techStack: ['Eleventy', 'Contentful CMS', 'Netlify Functions', 'JavaScript', 'OMDB API'],
    achievements: [
      '60% performance improvement with optimized API calls',
      'Implemented async/await patterns for seamless data fetching',
      'State caching for improved user experience',
    ],
    liveUrl: 'https://movielog-demo.netlify.app',
    githubUrl: 'https://github.com/si6104/movielog',
    featured: true,
    category: 'fullstack',
  },
  {
    id: 2,
    title: 'Team Synapse',
    description:
      'Sustainable IT research website with interactive data visualizations and comprehensive analytics dashboard.',
    image: null,
    techStack: ['HTML5', 'CSS3', 'JavaScript ES6', 'Chart.js'],
    achievements: [
      '100% uptime with optimized hosting',
      'Mobile-first responsive design',
      'Interactive Chart.js visualizations',
    ],
    liveUrl: 'https://team-synapse.netlify.app',
    githubUrl: 'https://github.com/si6104/team-synapse',
    featured: true,
    category: 'frontend',
  },
  {
    id: 3,
    title: 'Inventory Management System',
    description:
      'Desktop application for comprehensive inventory management with CRUD operations, reporting, and data analytics.',
    image: null,
    techStack: ['Java', 'MySQL', 'JDBC', 'Swing'],
    achievements: [
      '99.9% data accuracy with validation',
      '50% reduced training time with intuitive UI',
      'Handles 5000+ inventory records efficiently',
    ],
    liveUrl: null,
    githubUrl: 'https://github.com/si6104/inventory-system',
    featured: true,
    category: 'backend',
  },
  {
    id: 4,
    title: 'Weather Dashboard',
    description:
      'Real-time weather application with location-based forecasts, interactive maps, and severe weather alerts.',
    image: null,
    techStack: ['React', 'Node.js', 'OpenWeather API', 'Tailwind CSS'],
    achievements: [
      'Real-time weather updates every 5 minutes',
      '7-day forecast with hourly breakdowns',
      'Location-based weather alerts',
    ],
    liveUrl: null,
    githubUrl: 'https://github.com/si6104/weather-dashboard',
    featured: false,
    category: 'fullstack',
  },
  {
    id: 5,
    title: 'Task Management API',
    description:
      'RESTful API for task management with authentication, role-based access control, and team collaboration features.',
    image: null,
    techStack: ['Python', 'Flask', 'PostgreSQL', 'JWT', 'Docker'],
    achievements: [
      'Secure JWT authentication',
      'Role-based access control',
      'Dockerized for easy deployment',
    ],
    liveUrl: null,
    githubUrl: 'https://github.com/si6104/task-api',
    featured: false,
    category: 'backend',
  },
  {
    id: 6,
    title: 'E-Commerce Platform',
    description:
      'Full-featured e-commerce platform with product catalog, shopping cart, payment integration, and order management.',
    image: null,
    techStack: ['React', 'Spring Boot', 'MongoDB', 'Stripe', 'AWS'],
    achievements: [
      'Stripe payment integration',
      'AWS S3 for product images',
      'Real-time inventory updates',
    ],
    liveUrl: null,
    githubUrl: 'https://github.com/si6104/ecommerce',
    featured: false,
    category: 'fullstack',
  },
];

const categories = [
  { id: 'all', label: 'All Projects' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
];

function Projects() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProjects =
    activeCategory === 'all'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <SectionWrapper id="projects">
      <div className="section-container">
        <SectionTitle
          title="Featured Projects"
          subtitle="A collection of projects that showcase my skills and passion for building great software"
          highlight="Projects"
        />

        {/* Category Filter */}
        <ScrollReveal animation="fade-in" className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                  : 'bg-gray-100 dark:bg-dark-100 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-dark-300'
              }`}
            >
              {category.label}
            </motion.button>
          ))}
        </ScrollReveal>

        {/* Projects Grid - Optimized with scroll reveal */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="sync">
            {filteredProjects.map((project, index) => (
              <ScrollReveal
                key={project.id}
                animation="slide-in-up"
                delay={Math.min(index + 1, 8)}
                threshold={0.1}
              >
                <ProjectCard project={project} index={index} />
              </ScrollReveal>
            ))}
          </AnimatePresence>
        </div>

        {/* View More Button */}
        <ScrollReveal animation="fade-in" className="text-center mt-12">
          <motion.a
            href="https://github.com/si6104"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-secondary"
          >
            View More on GitHub
          </motion.a>
        </ScrollReveal>
      </div>
    </SectionWrapper>
  );
}

export default Projects;
