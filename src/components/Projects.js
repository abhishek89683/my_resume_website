import React from 'react';
import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub, FiShoppingCart, FiBook, FiCheckSquare, FiCpu } from 'react-icons/fi';

const Projects = () => {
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

  const projects = [
    {
      title: "Mega-Mart",
      description: "Full-featured e-commerce platform with user authentication, shopping cart, order management, and Razorpay payment integration.",
      tech: ["React.js", "Node.js", "MongoDB", "Express", "Razorpay"],
      icon: <FiShoppingCart className="w-8 h-8" />,
      github: "https://github.com/abhishek89683/mega-mart",
      demo: "https://mega-mart-1-6xzb.onrender.com/",
      features: ["User Authentication", "Shopping Cart", "Payment Gateway", "Order Management"]
    },
    {
      title: "Library Management System",
      description: "Comprehensive library management solution built with Spring Boot and MySQL for efficient book and user management.",
      tech: ["Spring Boot", "MySQL", "Java", "REST API", "Maven"],
      icon: <FiBook className="w-8 h-8" />,
      github: "https://github.com/abhishek89683/library-management",
      demo: "#",
      features: ["Book Management", "User System", "Issue/Return", "Admin Dashboard"]
    },
    {
      title: "To-Do List App",
      description: "Responsive task management application with dark/light mode toggle, local storage persistence, and intuitive UI.",
      tech: ["JavaScript", "HTML5", "CSS3", "Local Storage", "Responsive Design"],
      icon: <FiCheckSquare className="w-8 h-8" />,
      github: "https://github.com/abhishek89683/todo-app",
      demo: "#",
      features: ["Task Management", "Dark/Light Mode", "Local Storage", "Responsive"]
    },
    {
      title: "Obstacle Avoiding Car",
      description: "IoT project using Arduino and ultrasonic sensors to build an autonomous car that detects and avoids obstacles.",
      tech: ["Arduino", "Ultrasonic Sensors", "C++", "IoT", "Hardware Integration"],
      icon: <FiCpu className="w-8 h-8" />,
      github: "https://github.com/abhishek89683/obstacle-avoiding-car",
      demo: "#",
      features: ["Obstacle Detection", "Autonomous Navigation", "Sensor Integration", "Real-time Processing"]
    }
  ];

  const getTechColor = (tech) => {
    const colors = {
      "React.js": "bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-200",
      "Node.js": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
      "MongoDB": "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200",
      "Express": "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200",
      "Razorpay": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
      "Spring Boot": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
      "MySQL": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
      "Java": "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
      "REST API": "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
      "Maven": "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
      "JavaScript": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
      "HTML5": "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
      "CSS3": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
      "Local Storage": "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200",
      "Responsive Design": "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
      "Arduino": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
      "Ultrasonic Sensors": "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200",
      "C++": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
      "IoT": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
      "Hardware Integration": "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
    };
    return colors[tech] || "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200";
  };

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-800">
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
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
            <p className="text-gray-600 dark:text-gray-400 mt-6 max-w-2xl mx-auto">
              A showcase of my technical projects demonstrating skills in various technologies
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="bg-gray-50 dark:bg-gray-700 rounded-xl overflow-hidden shadow-lg card-hover"
              >
                {/* Project Header */}
                <div className="p-6 border-b border-gray-200 dark:border-gray-600">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg text-white">
                        {project.icon}
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Features */}
                <div className="px-6 py-4">
                  <div className="flex flex-wrap gap-2">
                    {project.features.map((feature, featureIndex) => (
                      <span
                        key={featureIndex}
                        className="text-xs bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300 px-2 py-1 rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="px-6 pb-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className={`text-xs px-3 py-1 rounded-full font-medium ${getTechColor(tech)}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Project Links */}
                <div className="px-6 pb-6 flex gap-4">
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-800 dark:bg-gray-900 text-white rounded-lg hover:bg-gray-700 dark:hover:bg-gray-600 transition-colors duration-300"
                  >
                    <FiGithub className="w-4 h-4" />
                    GitHub
                  </motion.a>
                  
                  <motion.a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-300"
                  >
                    <FiExternalLink className="w-4 h-4" />
                    Live Demo
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View More */}
          <motion.div
            variants={itemVariants}
            className="text-center mt-12"
          >
            <motion.a
              href="https://github.com/abhishek89683"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-secondary"
            >
              View All Projects on GitHub
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
