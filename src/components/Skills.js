import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.1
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

  const skills = {
    "Languages": [
      { name: "Java", level: 85, color: "bg-orange-500" },
      { name: "JavaScript", level: 70, color: "bg-yellow-500" },
      { name: "C++", level: 60, color: "bg-blue-500" },
      { name: "C", level: 60, color: "bg-gray-500" }
    ],
    "Technologies": [
      { name: "React.js", level: 60, color: "bg-cyan-500" },
      { name: "Node.js", level: 60, color: "bg-green-500" },
      { name: "MongoDB", level: 60, color: "bg-green-600" },
      { name: "MySQL", level: 60, color: "bg-blue-600" }
    ],
    "Tools": [
      { name: "Git", level: 85, color: "bg-red-500" },
      { name: "GitHub", level: 90, color: "bg-gray-700" },
      { name: "Postman", level: 80, color: "bg-orange-600" },
      { name: "Linux", level: 70, color: "bg-gray-900" },
      { name: "AWS", level: 70, color: "bg-yellow-600" }
    ],
    "Core Concepts": [
      { name: "Data Structures", level: 85, color: "bg-purple-500" },
      { name: "Algorithms", level: 80, color: "bg-indigo-500" },
      { name: "DBMS", level: 75, color: "bg-pink-500" },
      { name: "Operating Systems", level: 70, color: "bg-red-600" },
      { name: "Computer Networks", level: 60, color: "bg-blue-700" }
    ]
  };

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-900">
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
              Technical <span className="gradient-text">Skills</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
            <p className="text-gray-600 dark:text-gray-400 mt-6 max-w-2xl mx-auto">
              A comprehensive overview of my technical expertise across different domains
            </p>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {Object.entries(skills).map(([category, skillList], categoryIndex) => (
              <motion.div
                key={category}
                variants={itemVariants}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg card-hover"
              >
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
                  <span className="w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mr-3" />
                  {category}
                </h3>
                
                <div className="space-y-4">
                  {skillList.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      viewport={{ once: true }}
                      transition={{ 
                        duration: 0.8, 
                        delay: (categoryIndex * 0.1) + (skillIndex * 0.1),
                        ease: "easeOut"
                      }}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-700 dark:text-gray-300 font-medium">
                          {skill.name}
                        </span>
                        <span className="text-gray-500 dark:text-gray-400 text-sm">
                          {skill.level}%
                        </span>
                      </div>
                      
                      <div className="relative h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ 
                            duration: 1, 
                            delay: (categoryIndex * 0.1) + (skillIndex * 0.1) + 0.2,
                            ease: "easeOut"
                          }}
                          className={`absolute top-0 left-0 h-full ${skill.color} rounded-full`}
                        >
                          <motion.div
                            animate={{ 
                              boxShadow: ["0 0 0px rgba(59, 130, 246, 0.5)", "0 0 20px rgba(59, 130, 246, 0.8)", "0 0 0px rgba(59, 130, 246, 0.5)"]
                            }}
                            transition={{ 
                              duration: 2, 
                              repeat: Infinity, 
                              delay: skillIndex * 0.2 
                            }}
                            className="w-full h-full"
                          />
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Info */}
          <motion.div
            variants={itemVariants}
            className="mt-12 text-center"
          >
            <p className="text-gray-600 dark:text-gray-400">
              Always eager to learn new technologies and expand my skillset
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
