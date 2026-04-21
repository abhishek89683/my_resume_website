import React from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiDatabase, FiLayers, FiTrendingUp } from 'react-icons/fi';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const features = [
    {
      icon: <FiCode className="w-8 h-8" />,
      title: "Clean Code",
      description: "Writing maintainable and scalable code with best practices"
    },
    {
      icon: <FiDatabase className="w-8 h-8" />,
      title: "Data Structures",
      description: "Strong foundation in algorithms and problem-solving"
    },
    {
      icon: <FiLayers className="w-8 h-8" />,
      title: "Full Stack",
      description: "End-to-end development experience with MERN stack"
    },
    {
      icon: <FiTrendingUp className="w-8 h-8" />,
      title: "Continuous Learning",
      description: "Always exploring new technologies and frameworks"
    }
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
        >
          {/* Section Title */}
          <motion.div
            variants={itemVariants}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              About <span className="gradient-text">Me</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
          </motion.div>

          {/* About Content */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Text Content */}
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl sm:text-3xl font-semibold text-gray-900 dark:text-white mb-6">
                Passionate Developer & Problem Solver
              </h3>
              
              <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-6">
                I'm an enthusiastic Computer Science Engineering student at Chitkara University with a strong 
                passion for building innovative solutions and solving complex problems.
              </p>
              
              <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-6">
                My journey in tech started with curiosity about how things work and has evolved into a 
                deep love for creating applications that make a difference. I specialize in MERN stack 
                development and have hands-on experience with various technologies and frameworks.
              </p>
              
              <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies, contributing to open-source 
                projects, or working on personal projects that challenge me to learn and grow.
              </p>
            </motion.div>

            {/* Stats Grid */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-6">
              {[
                { number: "4+", label: "Projects Completed" },
                { number: "8.06", label: "CGPA" },
                { number: "5+", label: "Technologies" },
                { number: "0", label: "Years Experience" }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-700 dark:to-gray-600 p-6 rounded-xl text-center card-hover"
                >
                  <div className="text-3xl sm:text-4xl font-bold gradient-text mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Features Grid */}
          <motion.div variants={itemVariants}>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className="text-center p-6 bg-gray-50 dark:bg-gray-700 rounded-xl card-hover"
                >
                  <div className="flex justify-center mb-4 text-blue-600 dark:text-blue-400">
                    {feature.icon}
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {feature.title}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
