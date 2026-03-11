import { motion } from 'framer-motion';
import { Mail, MapPin, Github, Linkedin, ExternalLink } from 'lucide-react';
import SectionWrapper from '../components/SectionWrapper';
import SectionTitle from '../components/SectionTitle';
import ContactForm from '../components/ContactForm';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'saitrivedi61@gmail.com',
    href: 'mailto:saitrivedi61@gmail.com',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Oshawa, ON, Canada',
    href: null,
  },
];

const socialLinks = [
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/si6104',
    href: 'https://github.com/si6104',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/saitrivedi',
    href: 'https://linkedin.com/in/saitrivedi',
  },
];

function Contact() {
  return (
    <SectionWrapper id="contact" className="bg-gray-50 dark:bg-dark-300/50">
      <div className="section-container">
        <SectionTitle
          title="Get In Touch"
          subtitle="Have a project in mind or want to collaborate? Feel free to reach out!"
          highlight="Touch"
        />

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <div>
            <div className="card p-6 md:p-8">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                Send me a message
              </h3>
              <ContactForm />
            </div>
          </div>

          {/* Contact Info */}
          <div
            className="space-y-8"
          >
            {/* Contact Details Card */}
            <div className="card p-6 md:p-8">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                Contact Information
              </h3>

              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-4"
                  >
                    <div className="p-3 bg-primary-500/10 rounded-lg flex-shrink-0">
                      <item.icon className="text-primary-500" size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-gray-900 dark:text-white font-medium hover:text-primary-500 transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-gray-900 dark:text-white font-medium">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links Card */}
            <div className="card p-6 md:p-8">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                Connect with me
              </h3>

              <div className="space-y-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 5 }}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-dark-300 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-200 transition-colors group"
                  >
                    <div className="flex items-center gap-4">
                      <social.icon className="text-gray-600 dark:text-gray-400 group-hover:text-primary-500 transition-colors" size={20} />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {social.label}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {social.value}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="text-gray-400 group-hover:text-primary-500 transition-colors" size={18} />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Availability Card */}
            <div
              className="card p-6 bg-gradient-to-r from-primary-500/10 to-secondary-500/10 border-primary-500/20"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
                </span>
                <span className="font-medium text-gray-900 dark:text-white">
                  Available for opportunities
                </span>
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                I'm currently looking for internship and full-time opportunities. 
                Feel free to reach out if you have an exciting project or role!
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

export default Contact;
