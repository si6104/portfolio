import { motion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import SectionTitle from '../components/SectionTitle';
import TimelineItem from '../components/TimelineItem';

const experiences = [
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
      'Maintained store presentation standards during high-traffic periods',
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
      'Contributed to team efficiency during peak hours',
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
      'Participated in seasonal promotions and store events',
    ],
  },
];

function Experience() {
  return (
    <SectionWrapper id="experience" className="bg-gray-50 dark:bg-dark-300/50">
      <div className="section-container">
        <SectionTitle
          title="Work Experience"
          subtitle="My professional journey and the valuable skills I've gained along the way"
          highlight="Experience"
        />

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Center Line - Desktop */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-primary-500/50 via-secondary-500/50 to-accent-500/50" />

          {/* Experience Items */}
          <div className="space-y-8 md:space-y-0">
            {experiences.map((experience, index) => (
              <TimelineItem
                key={experience.id}
                item={experience}
                index={index}
                isLast={index === experiences.length - 1}
              />
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div
          className="text-center mt-16"
        >
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Interested in working together?
          </p>
          <motion.a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              const element = document.getElementById('contact');
              if (element) {
                if (window.lenis) {
                  window.lenis.scrollTo(element, { offset: -80, duration: 1.2 });
                } else {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary"
          >
            Let's Connect
          </motion.a>
        </div>
      </div>
    </SectionWrapper>
  );
}

export default Experience;
