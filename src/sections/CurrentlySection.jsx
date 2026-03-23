import { motion } from 'framer-motion';
import { Code, Coffee, Book, Rocket, Target, Music, Zap, Trophy } from 'lucide-react';

const CurrentlySection = () => {
  const activities = [
    {
      icon: Code,
      title: "Building",
      description: "Creating a portfolio website with React and Glassmorphism design",
      color: "from-orange-400 to-yellow-400",
      status: "90% Complete"
    },
    {
      icon: Book,
      title: "Learning",
      description: "Deep diving into system architecture and building production-ready full-stack solutions",
      color: "from-amber-400 to-rose-400",
      status: "In Progress"
    },
    {
      icon: Target,
      title: "Focusing On",
      description: "Final semester projects at Durham College",
      color: "from-green-400 to-emerald-400",
      status: "Spring 2026"
    },
    {
      icon: Coffee,
      title: "Daily Ritual",
      description: "Coffee → Code → Gym → Repeat ☕",
      color: "from-orange-400 to-red-400",
      status: "Every Day"
    }
  ];

  const stats = [
    { label: "GitHub Repos", value: "15+", icon: Zap, color: "text-orange-500 dark:text-yellow-400" },
    { label: "Lines of Code", value: "10,000+", icon: Code, color: "text-orange-600 dark:text-orange-400" },
    { label: "Projects Built", value: "12", icon: Trophy, color: "text-red-600 dark:text-amber-400" },
    { label: "Learning Hours", value: "200+", icon: Book, color: "text-emerald-600 dark:text-green-400" }
  ];

  const nowPlaying = {
    song: "Lofi Hip Hop",
    artist: "Coding Beats",
    isPlaying: true
  };

  return (
    <section className="py-20 px-4 relative overflow-hidden bg-white/30 dark:bg-transparent">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-orange-500/5 dark:via-purple-500/5 to-transparent" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className="inline-block mb-4"
          >
            <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse mx-auto mb-2" />
          </motion.div>
          
          <h2 className="text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            What I'm Up To Right Now
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Currently studying, building, and growing as a developer
          </p>
        </motion.div>

        {/* Main Activity Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {activities.map((activity, index) => (
            <motion.div
              key={activity.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="relative group"
            >
              <div className="h-full p-6 rounded-2xl
                            bg-orange-50 dark:bg-white/5 backdrop-blur-lg
                            border border-orange-200 dark:border-white/10
                            hover:border-orange-300 dark:hover:border-white/20
                            transition-all duration-300">
                
                {/* Icon with Gradient */}
                <div className={`w-14 h-14 rounded-xl mb-4
                              bg-gradient-to-br ${activity.color}
                              flex items-center justify-center
                              shadow-lg group-hover:shadow-xl
                              transition-shadow`}>
                  <activity.icon className="w-7 h-7 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {activity.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 leading-relaxed">
                  {activity.description}
                </p>

                {/* Status Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full
                              bg-orange-100 dark:bg-white/10 border border-orange-300 dark:border-white/20 text-xs text-gray-700 dark:text-gray-300">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  {activity.status}
                </div>

                {/* Hover Glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 
                              transition-opacity duration-500 pointer-events-none -z-10">
                  <div className={`absolute inset-0 bg-gradient-to-br ${activity.color} opacity-20 blur-2xl rounded-2xl`} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="p-6 rounded-2xl
                       bg-orange-50 dark:bg-white/5 backdrop-blur-lg
                       border border-orange-200 dark:border-white/10
                       hover:border-orange-300 dark:hover:border-white/20
                       transition-all duration-300
                       text-center"
            >
              <stat.icon className={`w-8 h-8 mx-auto mb-3 ${stat.color}`} />
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Now Playing (Optional - Fun Touch) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-md mx-auto"
        >
          <div className="p-6 rounded-2xl
                        bg-gradient-to-br from-orange-100 dark:from-green-500/10 to-amber-100 dark:to-emerald-500/10
                        backdrop-blur-lg
                        border border-orange-300 dark:border-green-500/20">
            <div className="flex items-center gap-4">
              <Music className="w-10 h-10 text-orange-500 dark:text-green-400 animate-pulse" />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 rounded-full bg-orange-500 dark:bg-green-400 animate-pulse" />
                  <span className="text-xs text-gray-600 dark:text-gray-400">Currently Coding To</span>
                </div>
                <div className="font-semibold text-gray-900 dark:text-white">{nowPlaying.song}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">{nowPlaying.artist}</div>
              </div>
              <div className="flex gap-1">
                {[1, 2, 3, 4].map((bar) => (
                  <motion.div
                    key={bar}
                    animate={{ height: [8, 20, 8] }}
                    transition={{
                      duration: 0.8,
                      repeat: Infinity,
                      delay: bar * 0.1
                    }}
                    className="w-1 bg-orange-500 dark:bg-green-400 rounded-full"
                    style={{ height: 8 }}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quote or Motto */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-gray-700 dark:text-gray-400 italic text-lg">
            "Code is like humor. When you have to explain it, it's bad." 
            <span className="text-gray-600 dark:text-gray-500"> - Cory House</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CurrentlySection;

