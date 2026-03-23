import { motion } from 'framer-motion';
import HoneycombGrid from '../components/HoneycombGrid';
import ScrollReveal from '../components/ScrollReveal';

function Skills() {
  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-50/30 to-transparent dark:via-purple-900/10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Section Title */}
        <ScrollReveal animation="slide-in-up">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4
                           bg-gradient-to-r from-orange-500 via-rose-400 to-amber-500
                           bg-clip-text text-transparent">
              Skills & Technologies
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
              Hover over hexagons to see proficiency levels and experience
            </p>
          </motion.div>
        </ScrollReveal>

        {/* Honeycomb Grid */}
        <HoneycombGrid />

        {/* Legend */}
        <ScrollReveal animation="fade-in">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-16 flex flex-wrap justify-center gap-6 text-sm text-gray-600 dark:text-gray-400"
          >
            <div className="flex items-center gap-2">
              <div className="w-6 h-7 hexagon bg-gradient-to-br from-cyan-400 to-cyan-600" />
              <span>Core Skills</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-6 hexagon bg-gradient-to-br from-rose-400 to-rose-600" />
              <span>Secondary Skills</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-5 hexagon bg-gradient-to-br from-pink-400 to-pink-600" />
              <span>Additional Tools</span>
            </div>
          </motion.div>
        </ScrollReveal>

        {/* Additional Info */}
        <ScrollReveal animation="fade-in" className="mt-12 text-center">
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            I'm constantly learning and expanding my skill set. Currently exploring{' '}
            <span className="text-orange-500 font-medium">Kubernetes</span>,{' '}
            <span className="text-purple-500 font-medium">Machine Learning</span>, and{' '}
            <span className="text-pink-500 font-medium">System Design</span>.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}

export default Skills;
