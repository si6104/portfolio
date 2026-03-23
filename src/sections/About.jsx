import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Code2, Cloud, Brain } from 'lucide-react';
import SectionWrapper from '../components/SectionWrapper';
import SectionTitle from '../components/SectionTitle';
import AnimatedCounter from '../components/AnimatedCounter';

const stats = [
  { label: 'Years of Experience', value: 2, suffix: '+' },
  { label: 'Projects Completed', value: 15, suffix: '+' },
  { label: 'Technologies Mastered', value: 20, suffix: '+' },
];

const interests = [
  { icon: Cloud, label: 'Cloud Architecture', color: 'text-orange-500' },
  { icon: Brain, label: 'Machine Learning', color: 'text-amber-500' },
  { icon: Code2, label: 'Backend Systems', color: 'text-moss-500' },
];

function About() {
  return (
    <SectionWrapper id="about" className="bg-gray-50 dark:bg-dark-300/50">
      <div className="section-container">
        <SectionTitle
          title="About Me"
          subtitle="Get to know me better - my background, passion, and what drives me"
          highlight="Me"
        />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Photo / Illustration */}
          <div
            className="relative"
          >
            <div className="relative max-w-md mx-auto">
              {/* Background Decorations - Static for performance */}
              <div className="absolute -top-4 -left-4 w-72 h-72 bg-gradient-to-r from-primary-500/20 to-secondary-500/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -right-4 w-64 h-64 bg-gradient-to-r from-secondary-500/20 to-accent-500/20 rounded-full blur-2xl" />

              {/* Photo Container */}
              <div className="relative bg-gradient-to-br from-primary-500 to-secondary-500 p-1 rounded-2xl shadow-2xl">
                <div className="bg-white dark:bg-dark-100 rounded-xl overflow-hidden">
                  {/* Placeholder Avatar */}
                  <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 dark:from-dark-100 dark:to-dark-300 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
                        <span className="text-5xl font-bold text-white">ST</span>
                      </div>
                      <p className="text-gray-500 dark:text-gray-400 text-sm">
                        Add your photo here
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements - Reduced animation */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-6 right-8 bg-white dark:bg-dark-100 p-3 rounded-xl shadow-lg"
              >
                <Code2 className="text-primary-500" size={24} />
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-4 left-8 bg-white dark:bg-dark-100 p-3 rounded-xl shadow-lg"
              >
                <Cloud className="text-secondary-500" size={24} />
              </motion.div>
            </div>
          </div>

          {/* Text Content */}
          <div
            className="space-y-6"
          >
            {/* Introduction */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                Hello! I'm <span className="gradient-text">Sai Trivedi</span>
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                I'm a passionate Full-Stack Developer with a keen interest in building 
                scalable, efficient, and user-friendly applications. I thrive on turning 
                complex problems into elegant solutions and am constantly exploring new 
                technologies to expand my skill set.
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                My journey in software development has been driven by curiosity and a 
                desire to create meaningful impact through technology. Whether it's 
                crafting intuitive user interfaces or architecting robust backend systems, 
                I approach every project with dedication and attention to detail.
              </p>
            </div>

            {/* Education */}
            <div
              className="flex items-start gap-4 p-4 bg-white dark:bg-dark-100 rounded-xl border border-gray-100 dark:border-gray-800"
            >
              <div className="p-3 bg-primary-500/10 rounded-lg">
                <GraduationCap className="text-primary-500" size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  Computer Programming and Analysis
                </h4>
                <p className="text-gray-600 dark:text-gray-400">Durham College</p>
                <div className="flex items-center gap-2 mt-1 text-sm text-gray-500">
                  <MapPin size={14} />
                  <span>Oshawa, ON</span>
                </div>
              </div>
            </div>

            {/* Interests */}
            <div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Areas of Interest
              </h4>
              <div className="flex flex-wrap gap-3">
                {interests.map((interest, index) => (
                  <motion.div
                    key={interest.label}
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-dark-100 rounded-full shadow-md border border-gray-100 dark:border-gray-800"
                  >
                    <interest.icon className={interest.color} size={18} />
                    <span className="text-gray-700 dark:text-gray-300 text-sm font-medium">
                      {interest.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              whileHover={{ y: -5 }}
              className="card p-6 text-center"
            >
              <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-gray-600 dark:text-gray-400 font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

export default About;

