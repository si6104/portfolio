import { motion } from 'framer-motion';
import HexagonSkill from './HexagonSkill';
import ScrollReveal from './ScrollReveal';

const HoneycombGrid = () => {
  // Main Skills (Large Hexagons - Center)
  const mainSkills = [
    { 
      name: 'React', 
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
      proficiency: 90,
      color: 'cyan',
      description: 'Frontend Library - 3 years experience'
    },
    { 
      name: 'Node.js', 
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
      proficiency: 85,
      color: 'green',
      description: 'Backend Runtime - 2 years experience'
    },
    { 
      name: 'Python', 
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
      proficiency: 85,
      color: 'blue',
      description: 'Programming Language - 2.5 years experience'
    },
    { 
      name: 'Java', 
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
      proficiency: 80,
      color: 'orange',
      description: 'OOP Language - 3 years experience'
    },
  ];

  // Secondary Skills (Medium Hexagons)
  const secondarySkills = [
    { 
      name: 'JavaScript', 
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg', 
      proficiency: 90, 
      color: 'orange',
      description: 'Core web language'
    },
    { 
      name: 'TypeScript', 
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg', 
      proficiency: 75, 
      color: 'blue',
      description: 'Type-safe JavaScript'
    },
    { 
      name: 'AWS', 
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg', 
      proficiency: 70, 
      color: 'orange',
      description: 'Cloud Services'
    },
    { 
      name: 'MySQL', 
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg', 
      proficiency: 85, 
      color: 'blue',
      description: 'Relational Database'
    },
    { 
      name: 'PostgreSQL', 
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', 
      proficiency: 80, 
      color: 'blue',
      description: 'Advanced SQL Database'
    },
    { 
      name: 'MongoDB', 
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg', 
      proficiency: 80, 
      color: 'green',
      description: 'NoSQL Database'
    },
  ];

  // Additional Skills (Small Hexagons - Edges)
  const additionalSkills = [
    { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg', color: 'orange' },
    { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg', color: 'blue' },
    { name: 'Express', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg', color: 'purple' },
    { name: 'Spring Boot', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg', color: 'green' },
    { name: 'Django', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg', color: 'green' },
    { name: 'Flask', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg', color: 'purple' },
    { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', color: 'cyan' },
    { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg', color: 'orange' },
    { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg', color: 'purple' },
    { name: 'Tailwind', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg', color: 'cyan' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.8 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 200,
        damping: 20
      }
    }
  };

  return (
    <div className="relative py-8">
      {/* Main Skills - Center (Large hexagons) */}
      <ScrollReveal animation="fade-in">
        <motion.div 
          className="flex flex-wrap justify-center gap-2 md:gap-4 mb-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {mainSkills.map((skill) => (
            <motion.div key={skill.name} variants={itemVariants}>
              <HexagonSkill {...skill} size="large" />
            </motion.div>
          ))}
        </motion.div>
      </ScrollReveal>

      {/* Secondary Skills - Middle ring (Medium hexagons) */}
      <ScrollReveal animation="fade-in">
        <motion.div 
          className="flex flex-wrap justify-center gap-1 md:gap-2 mb-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {secondarySkills.map((skill) => (
            <motion.div key={skill.name} variants={itemVariants}>
              <HexagonSkill {...skill} size="medium" />
            </motion.div>
          ))}
        </motion.div>
      </ScrollReveal>

      {/* Additional Skills - Outer ring (Small hexagons) */}
      <ScrollReveal animation="fade-in">
        <motion.div 
          className="flex flex-wrap justify-center gap-0 md:gap-1"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {additionalSkills.map((skill) => (
            <motion.div key={skill.name} variants={itemVariants}>
              <HexagonSkill {...skill} size="small" proficiency={75} />
            </motion.div>
          ))}
        </motion.div>
      </ScrollReveal>

      {/* Decorative connecting lines (optional visual) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-orange-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-1/4 w-40 h-40 bg-purple-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/2 w-36 h-36 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>
    </div>
  );
};

export default HoneycombGrid;

