import React from 'react';
import { motion } from 'framer-motion';
import { FiCalendar, FiAward, FiBookOpen } from 'react-icons/fi';

const Education = () => {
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

  const education = [
    {
      degree: "B.E. Computer Science Engineering",
      institution: "Chitkara University",
      period: "2023 - 2027",
      cgpa: "8.06",
      location: "Punjab, India",
      achievements: [
        "Active participant in coding competitions",
        "Member of Technical Club"
      ]
    }
  ];

  const achievements = [
    {
      icon: <FiAward className="w-6 h-6" />,
      title: "Academic Excellence",
      description: "Consistently maintaining high academic performance with CGPA above 8.0"
    },
    {
      icon: <FiBookOpen className="w-6 h-6" />,
      title: "Technical Skills",
      description: "Strong foundation in computer science fundamentals and programming"
    },
    {
      icon: <FiCalendar className="w-6 h-6" />,
      title: "Continuous Learning",
      description: "Actively learning new technologies and frameworks through online courses"
    }
  ];

  return (
    <section id="education" className="py-20 bg-gray-50 dark:bg-gray-900">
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
              <span className="gradient-text">Education</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
            <p className="text-gray-600 dark:text-gray-400 mt-6 max-w-2xl mx-auto">
              My academic journey and educational achievements
            </p>
          </motion.div>

          {/* Education Timeline */}
          <div className="max-w-4xl mx-auto mb-16">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="relative"
              >
                {/* Timeline line */}
                {index < education.length - 1 && (
                  <div className="absolute left-8 top-24 w-0.5 h-full bg-gradient-to-b from-blue-600 to-purple-600" />
                )}
                
                <div className="flex gap-8">
                  {/* Timeline dot */}
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white shadow-lg"
                  >
                    <FiBookOpen className="w-8 h-8" />
                  </motion.div>

                  {/* Education Card */}
                  <motion.div
                    whileHover={{ x: 10 }}
                    className="flex-1 bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg card-hover mb-8"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                      <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2 sm:mb-0">
                        {edu.degree}
                      </h3>
                      <span className="text-sm font-medium text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900 px-3 py-1 rounded-full">
                        {edu.period}
                      </span>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4 mb-6">
                      <div>
                        <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Institution
                        </h4>
                        <p className="text-gray-600 dark:text-gray-400">
                          {edu.institution}
                        </p>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Location
                        </h4>
                        <p className="text-gray-600 dark:text-gray-400">
                          {edu.location}
                        </p>
                      </div>
                    </div>

                    {/* CGPA Highlight */}
                    <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-700 dark:to-gray-600 rounded-lg p-4 mb-6">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700 dark:text-gray-300 font-medium">
                          CGPA
                        </span>
                        <span className="text-2xl font-bold gradient-text">
                          {edu.cgpa}
                        </span>
                      </div>
                    </div>

                    {/* Achievements */}
                    <div>
                      <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-3">
                        Key Achievements
                      </h4>
                      <ul className="space-y-2">
                        {edu.achievements.map((achievement, achIndex) => (
                          <li
                            key={achIndex}
                            className="flex items-center gap-2 text-gray-600 dark:text-gray-400"
                          >
                            <span className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0" />
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Achievements */}
          <motion.div
            variants={itemVariants}
            className="max-w-6xl mx-auto"
          >
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white text-center mb-8">
              Academic Highlights
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg card-hover text-center"
                >
                  <div className="flex justify-center mb-4 text-blue-600 dark:text-blue-400">
                    {achievement.icon}
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {achievement.title}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    {achievement.description}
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

export default Education;
