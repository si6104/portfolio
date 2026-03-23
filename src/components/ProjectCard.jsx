import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ChevronRight } from 'lucide-react';
import PropTypes from 'prop-types';

function ProjectCard({ project, index }) {
  const [isHovered, setIsHovered] = useState(false);

  const {
    title,
    description,
    image,
    techStack,
    achievements,
    liveUrl,
    githubUrl,
    featured,
  } = project;

  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="group relative overflow-hidden rounded-2xl 
                 bg-white/10 dark:bg-white/5 
                 backdrop-blur-lg 
                 border border-white/20 dark:border-white/10
                 shadow-glass hover:shadow-glass-hover
                 transition-all duration-300
                 hover:bg-white/20 dark:hover:bg-white/10"
    >
      {/* Glow effect on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-400/10 to-amber-400/10 rounded-2xl blur-xl" />
      </div>

      {/* Featured Badge */}
      {featured && (
        <div className="absolute top-4 left-4 z-10">
          <span className="px-3 py-1 text-xs font-semibold bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-full shadow-warm-sm">
            Featured
          </span>
        </div>
      )}

      {/* Project Image */}
      <div className="relative h-48 md:h-56 overflow-hidden">
        <motion.div
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-secondary-500/20"
        >
          {image ? (
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 dark:from-dark-100 dark:to-dark-300">
              <span className="text-4xl font-bold text-gray-300 dark:text-gray-600">
                {title.charAt(0)}
              </span>
            </div>
          )}
        </motion.div>

        {/* Hover Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent flex items-end p-4"
        >
          <div className="flex gap-3">
            {liveUrl && (
              <motion.a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
                           bg-white/20 backdrop-blur-md border border-white/30
                           text-white hover:bg-white/30 transition-all"
              >
                <ExternalLink size={16} />
                Live Demo
              </motion.a>
            )}
            {githubUrl && (
              <motion.a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
                           bg-white/10 backdrop-blur-md border border-white/20
                           text-white hover:bg-white/20 transition-all"
              >
                <Github size={16} />
                Code
              </motion.a>
            )}
          </div>
        </motion.div>
      </div>

      {/* Project Info */}
      <div className="p-6 relative z-10">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text group-hover:text-transparent transition-all">
          {title}
        </h3>
        <p className="text-gray-700 dark:text-gray-300 text-sm mb-4 line-clamp-2">
          {description}
        </p>

        {/* Tech Stack with glass effect */}
        <div className="flex flex-wrap gap-2 mb-4">
          {techStack.slice(0, 4).map((tech, i) => (
            <span
              key={i}
              className="px-3 py-1 rounded-full text-xs
                         bg-white/20 dark:bg-white/10
                         backdrop-blur-md
                         border border-white/30 dark:border-white/20
                         text-gray-800 dark:text-gray-200
                         hover:bg-white/30 transition-all"
            >
              {tech}
            </span>
          ))}
          {techStack.length > 4 && (
            <span className="px-3 py-1 rounded-full text-xs bg-white/20 backdrop-blur-md border border-white/30 text-gray-800 dark:text-gray-200">
              +{techStack.length - 4}
            </span>
          )}
        </div>

        {/* Key Achievements */}
        {achievements && achievements.length > 0 && (
          <div className="space-y-1">
            {achievements.slice(0, 2).map((achievement, i) => (
              <div
                key={i}
                className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400"
              >
                <ChevronRight
                  size={16}
                  className="text-primary-500 flex-shrink-0 mt-0.5"
                />
                <span className="line-clamp-1">{achievement}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

ProjectCard.propTypes = {
  project: PropTypes.shape({
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    image: PropTypes.string,
    techStack: PropTypes.arrayOf(PropTypes.string).isRequired,
    achievements: PropTypes.arrayOf(PropTypes.string),
    liveUrl: PropTypes.string,
    githubUrl: PropTypes.string,
    featured: PropTypes.bool,
  }).isRequired,
  index: PropTypes.number.isRequired,
};

export default ProjectCard;

