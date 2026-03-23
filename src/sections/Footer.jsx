import { motion } from 'framer-motion';
import { Heart, Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

const currentYear = new Date().getFullYear();

const socialLinks = [
  {
    icon: Github,
    href: 'https://github.com/si6104',
    label: 'GitHub',
  },
  {
    icon: Linkedin,
    href: 'https://linkedin.com/in/saitrivedi',
    label: 'LinkedIn',
  },
  {
    icon: Mail,
    href: 'mailto:saitrivedi61@gmail.com',
    label: 'Email',
  },
];

const quickLinks = [
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

function Footer() {
  const scrollToTop = () => {
    // Use Lenis if available, otherwise fallback to native
    if (window.lenis) {
      window.lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavClick = (href) => {
    const element = document.querySelector(href);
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
    <footer className="py-12 mt-20
                       bg-white/10 dark:bg-white/5
                       backdrop-blur-xl
                       border-t border-white/20 dark:border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <ScrollReveal animation="slide-in-up" delay={1}>
            <div className="space-y-4">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="inline-block"
            >
              <span className="text-2xl font-bold bg-gradient-to-r from-orange-500 via-rose-400 to-amber-500 bg-clip-text text-transparent">&lt;ST /&gt;</span>
            </a>
            <p className="text-gray-700 dark:text-gray-300 text-sm">
              Full-Stack Developer passionate about building 
              scalable applications and learning new technologies.
            </p>
            {/* Social Links with glass effect */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 rounded-xl
                             bg-white/20 backdrop-blur-md
                             border border-white/30
                             text-gray-700 dark:text-gray-300
                             hover:text-orange-600 dark:hover:text-orange-400
                             hover:bg-white/30 hover:shadow-warm-sm
                             transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
            </div>
          </ScrollReveal>

          {/* Quick Links */}
          <ScrollReveal animation="slide-in-up" delay={2}>
            <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-orange-400 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            </div>
          </ScrollReveal>

          {/* Contact Info */}
          <ScrollReveal animation="slide-in-up" delay={3}>
            <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
              Get in Touch
            </h3>
            <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
              <p>Oshawa, ON, Canada</p>
              <p>
                <a
                  href="mailto:saitrivedi61@gmail.com"
                  className="hover:text-blue-600 dark:hover:text-orange-400 transition-colors"
                >
                  saitrivedi61@gmail.com
                </a>
              </p>
            </div>

            {/* Back to Top with glass effect */}
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-6 flex items-center gap-2 px-4 py-2 rounded-xl
                         bg-white/20 backdrop-blur-md
                         border border-white/30
                         text-sm text-gray-700 dark:text-gray-300
                         hover:text-blue-600 dark:hover:text-orange-400
                         hover:bg-white/30 transition-all duration-300"
            >
              <ArrowUp size={16} />
              Back to top
            </motion.button>
            </div>
          </ScrollReveal>
        </div>

        {/* Bottom Bar */}
        <ScrollReveal animation="fade-in" className="mt-12 pt-8 border-t border-white/20 dark:border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-700 dark:text-gray-300 text-center md:text-left">
              © {currentYear} Sai Trivedi. All rights reserved.
            </p>
            <p className="text-sm text-gray-700 dark:text-gray-300 flex items-center gap-1">
              Made with{' '}
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Heart size={14} className="text-red-500 fill-red-500" />
              </motion.span>{' '}
              using React & Tailwind CSS
            </p>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}

export default Footer;

