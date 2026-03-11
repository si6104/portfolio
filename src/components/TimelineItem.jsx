import { motion } from 'framer-motion';
import PropTypes from 'prop-types';

function TimelineItem({ item, index, isLast }) {
  const isEven = index % 2 === 0;

  return (
    <div
      className={`flex items-center gap-4 md:gap-8 ${
        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
      }`}
    >
      {/* Content Card */}
      <div className="flex-1 md:w-1/2">
        <div
          className={`card p-6 ${
            isEven ? 'md:mr-8' : 'md:ml-8'
          } hover:shadow-xl transition-shadow duration-300`}
        >
          {/* Company Logo Placeholder */}
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary-500/20 to-secondary-500/20 flex items-center justify-center flex-shrink-0">
              <span className="text-2xl">{item.icon || '💼'}</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                {item.title}
              </h3>
              <p className="text-primary-500 font-medium">{item.company}</p>
            </div>
          </div>

          {/* Duration & Location */}
          <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-500 dark:text-gray-400">
            <span className="flex items-center gap-1">
              📅 {item.duration}
            </span>
            {item.location && (
              <span className="flex items-center gap-1">
                📍 {item.location}
              </span>
            )}
          </div>

          {/* Achievements */}
          {item.achievements && item.achievements.length > 0 && (
            <ul className="space-y-2">
              {item.achievements.map((achievement, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400"
                >
                  <span className="text-accent-500 mt-1">▸</span>
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Timeline Line & Dot - Hidden on mobile, visible on desktop */}
      <div className="hidden md:flex flex-col items-center">
        {/* Dot */}
        <div
          className="w-4 h-4 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 ring-4 ring-white dark:ring-dark-200 z-10"
        />

        {/* Line */}
        {!isLast && (
          <div
            className="w-0.5 bg-gradient-to-b from-primary-500/50 to-secondary-500/50 flex-1 min-h-[100px]"
          />
        )}
      </div>

      {/* Empty space for alternating layout */}
      <div className="hidden md:block flex-1 md:w-1/2" />
    </div>
  );
}

TimelineItem.propTypes = {
  item: PropTypes.shape({
    title: PropTypes.string.isRequired,
    company: PropTypes.string.isRequired,
    duration: PropTypes.string.isRequired,
    location: PropTypes.string,
    icon: PropTypes.string,
    achievements: PropTypes.arrayOf(PropTypes.string),
  }).isRequired,
  index: PropTypes.number.isRequired,
  isLast: PropTypes.bool,
};

export default TimelineItem;
