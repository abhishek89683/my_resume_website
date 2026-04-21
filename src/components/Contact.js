import React from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiGithub, FiMapPin } from 'react-icons/fi';

const Contact = () => {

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

  const contactInfo = [
    {
      icon: <FiMail className="w-6 h-6" />,
      title: "Email",
      value: "garga8877@gmail.com",
      link: "mailto:garga8877@gmail.com"
    },
    {
      icon: <FiPhone className="w-6 h-6" />,
      title: "Phone",
      value: "+91 8968378708",
      link: "tel:+918968378708"
    },
    {
      icon: <FiGithub className="w-6 h-6" />,
      title: "GitHub",
      value: "github.com/abhishek89683",
      link: "https://github.com/abhishek89683"
    },
    {
      icon: <FiMapPin className="w-6 h-6" />,
      title: "Location",
      value: "Punjab, India",
      link: null
    }
  ];

  
  return (
    <section id="contact" className="py-20 bg-white dark:bg-gray-800">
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
              Get In <span className="gradient-text">Touch</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
            <p className="text-gray-600 dark:text-gray-400 mt-6 max-w-2xl mx-auto">
              Feel free to reach out for collaborations, opportunities, or just to say hello!
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {/* Contact Information */}
            <motion.div variants={itemVariants} className="text-center">
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-12">
                Contact Information
              </h3>
              
              <div className="grid sm:grid-cols-2 gap-6 mb-12">
                {contactInfo.map((info, index) => (
                  <motion.a
                    key={index}
                    href={info.link}
                    target={info.link?.includes('http') ? '_blank' : undefined}
                    rel={info.link?.includes('http') ? 'noopener noreferrer' : undefined}
                    whileHover={{ y: -5 }}
                    className={`flex items-center gap-4 p-6 bg-gray-50 dark:bg-gray-700 rounded-xl card-hover ${
                      info.link ? 'cursor-pointer' : 'cursor-default'
                    }`}
                  >
                    <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center text-white">
                      {info.icon}
                    </div>
                    <div className="text-left">
                      <h4 className="font-medium text-gray-900 dark:text-white mb-1">
                        {info.title}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-300">
                        {info.value}
                      </p>
                    </div>
                  </motion.a>
                ))}
              </div>

              {/* Social Links */}
              <motion.div variants={itemVariants}>
                <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-6">
                  Connect with me
                </h4>
                <div className="flex justify-center gap-4">
                  <motion.a
                    href="https://github.com/abhishek89683"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-14 h-14 bg-gray-200 dark:bg-gray-700 rounded-xl flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors duration-300"
                  >
                    <FiGithub className="w-7 h-7" />
                  </motion.a>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
