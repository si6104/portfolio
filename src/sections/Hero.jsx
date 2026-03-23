import { motion } from 'framer-motion';
import { ChevronDown, Eye, Github, Linkedin, Mail } from 'lucide-react';
import TypeWriter from '../components/TypeWriter';
import ParticleBackground from '../components/ParticleBackground';

const roles = ['Full-Stack Developer', 'Cloud Enthusiast', 'Problem Solver'];

const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/si6104',
    icon: Github,
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/saitrivedi',
    icon: Linkedin,
  },
  {
    name: 'Email',
    url: 'mailto:saitrivedi61@gmail.com',
    icon: Mail,
  },
];

function Hero() {
  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      // Use Lenis if available, otherwise fallback to native
      if (window.lenis) {
        window.lenis.scrollTo(element, { offset: -80, duration: 1.2 });
      } else {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const scrollToNext = () => {
    const element = document.getElementById('about');
    if (element) {
      // Use Lenis if available, otherwise fallback to native
      if (window.lenis) {
        window.lenis.scrollTo(element, { offset: -80, duration: 1.2 });
      } else {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50/50 via-amber-50/50 to-rose-50/50 dark:from-gray-900 dark:via-orange-900/10 dark:to-amber-900/10" />

      {/* Animated Gradient Mesh Overlay */}
      <div className="absolute inset-0 opacity-40 dark:opacity-30">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 via-rose-500/20 to-amber-500/20 animate-gradient bg-200%" />
      </div>

      {/* Particle Background - Reduced for performance */}
      <ParticleBackground particleCount={15} />

      {/* Floating Glass Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-72 h-72 bg-orange-400/10 rounded-full blur-3xl animate-float-glass"
          style={{ willChange: 'transform' }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl animate-float-glass-delayed"
          style={{ willChange: 'transform' }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-rose-400/10 rounded-full blur-3xl animate-float-glass"
          style={{ willChange: 'transform' }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Glass Container for Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8"
        >
          <div className="max-w-2xl mx-auto rounded-2xl overflow-hidden
                          bg-white/10 dark:bg-gray-900/30
                          backdrop-blur-xl
                          border border-white/20 dark:border-white/10
                          shadow-glass">
            <div className="flex items-center gap-2 px-4 py-3 bg-white/10 dark:bg-gray-900/30 border-b border-white/20">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-4 text-gray-500 dark:text-gray-400 text-sm">terminal</span>
            </div>
            <div className="p-4 text-left space-y-2 font-mono">
              <div className="flex items-center gap-2">
                <span className="text-green-400">$</span>
                <span className="text-gray-500 dark:text-gray-400">whoami</span>
              </div>
              <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-orange-500 via-rose-400 to-amber-500 bg-clip-text text-transparent">
                Sai Trivedi
              </div>
              <div className="flex items-center gap-2 mt-4">
                <span className="text-green-400">$</span>
                <span className="text-gray-500 dark:text-gray-400">echo $ROLE</span>
              </div>
              <div className="text-lg md:text-xl text-amber-600 dark:text-amber-400">
                <TypeWriter texts={roles} speed={80} deleteSpeed={40} pauseTime={2500} />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-gray-700 dark:text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-8"
        >
          Building scalable applications with modern technologies.
          <br className="hidden sm:block" />
          Passionate about cloud architecture and clean code.
        </motion.p>

        {/* CTA Buttons with glass effect */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                const element = document.getElementById('projects');
                if (element) {
                  if (window.lenis) {
                    window.lenis.scrollTo(element, { offset: -80, duration: 1.2 });
                  } else {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }
              }}
              className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white
                       bg-gradient-to-r from-orange-500 to-amber-500 rounded-full
                       shadow-warm-md hover:shadow-warm-lg hover:scale-105
                       transition-all duration-300 ease-out z-10 relative"
            >
              View Projects
            </a>
          <motion.a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center px-8 py-3 rounded-xl
                       bg-white/20 backdrop-blur-md
                       border border-white/30
                       text-gray-800 dark:text-gray-200 font-semibold
                       hover:bg-white/30
                       transition-all duration-300"
          >
            <Eye size={20} className="mr-2" />
            View Resume
          </motion.a>
        </motion.div>

        {/* Social Links with glass effect */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="flex items-center justify-center gap-6"
        >
          {socialLinks.map((social) => (
            <motion.a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -5 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 rounded-xl
                         bg-white/20 backdrop-blur-md
                         border border-white/30
                         shadow-glass hover:shadow-glass-hover
                         text-gray-700 dark:text-gray-300
                         hover:text-blue-600 dark:hover:text-orange-400
                         hover:bg-white/30
                         transition-all duration-300"
              aria-label={social.name}
            >
              <social.icon size={24} />
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.button
        onClick={scrollToNext}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-gray-400 dark:text-gray-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
        aria-label="Scroll to next section"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-sm font-medium">Scroll Down</span>
          <ChevronDown size={24} />
        </motion.div>
      </motion.button>
    </section>
  );
}

export default Hero;

