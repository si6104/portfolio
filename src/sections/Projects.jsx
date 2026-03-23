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
    image: '/images/Screenshot 2026-03-12 223649.png',
    techStack: ['Eleventy', 'Contentful CMS', 'Netlify Functions', 'JavaScript', 'OMDB API'],
    achievements: [
      '60% performance improvement with optimized API calls',
      'Implemented async/await patterns for seamless data fetching',
      'State caching for improved user experience',
    ],
    liveUrl: 'https://693102ce20186a58fba0b553--movvieverse.netlify.app/',
    githubUrl: 'https://github.com/si6104/movielog',
    featured: true,
    category: 'fullstack',
  },
  {
    id: 2,
    title: 'Team Synapse',
    description:
      'Sustainable IT research website with interactive data visualizations and comprehensive analytics dashboard.',
    image: '/images/team-synapse.png',
    techStack: ['HTML5', 'CSS3', 'JavaScript ES6', 'Chart.js'],
    achievements: [
      '100% uptime with optimized hosting',
      'Mobile-first responsive design',
      'Interactive Chart.js visualizations',
    ],
    liveUrl: 'https://team-synapse.netlify.app',
    githubUrl: 'https://github.com/si6104/Team-Synapse',
    featured: true,
    category: 'frontend',
  },
  {
    id: 3,
    title: 'Portfolio Website',
    description:
      'Personal portfolio website built with React, showcasing projects, skills, and experience with glassmorphism design and smooth animations.',
    image: '/images/Screenshot 2026-03-12 224109.png',
    techStack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'JavaScript'],
    achievements: [
      'Responsive design optimized for all devices',
      'Smooth scroll animations and transitions',
      'Dark mode support with theme persistence',
    ],
    liveUrl: 'https://saitrivedi.dev',
    githubUrl: 'https://github.com/si6104/portfolio',
    featured: true,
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
                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/25'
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
