
import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { HiBriefcase, HiCode, HiLightBulb } from 'react-icons/hi';

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.3 });

  const achievements = [
    {
      icon: HiCode,
      title: 'Full Stack Development',
      description: 'Built complete web applications using Java Spring Boot backend and React frontend'
    },
    {
      icon: HiLightBulb,
      title: 'Problem Solving',
      description: 'Developed efficient solutions for complex business requirements and technical challenges'
    },
    {
      icon: HiBriefcase,
      title: 'Professional Growth',
      description: 'Gained valuable industry experience working on real-world projects and collaborating with teams'
    }
  ];

  const skills = [
    'Java Spring Boot',
    'RESTful APIs',
    'Database Design',
    'React.js',
    'Frontend Development',
    'Code Review',
    'Agile Methodology',
    'Team Collaboration'
  ];

  return (
    <section id="experience" className="py-10 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
            My <span className="text-primary-600 text-blue-500">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto mb-6"></div>
          <p className="text-md text-black max-w-2xl mx-auto ">
            Professional experience that shaped my development skills and industry knowledge
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Experience Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-md p-8 border border-gray-100"
          >
            <div className="flex items-center mb-6">
              <div className="bg-primary-100 p-3 rounded-lg mr-4">
                <HiBriefcase className="text-primary-600 text-2xl" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Java Spring Boot Developer</h3>
                <p className="font-semibold">Upcode (6 month Internship)</p>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-md sm:text-md text-black leading-relaxed">
                Gained hands-on experience in full-stack development during my internship at Upcode. 
                Worked extensively with Java Spring Boot for backend development and modern frontend technologies.
              </p>
              
              <div className="border-l-4 border-primary-200 pl-4">
                <p className="text-md text-black">
                  "Focused on writing clean, efficient code and delivering user-friendly applications 
                  while collaborating with experienced developers and learning industry best practices."
                </p>
              </div>
            </div>

            {/* Skills gained */}
            <div className="mt-8">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Skills Developed</h4>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    className="bg-gray-100 text-blue-500 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Key Achievements</h3>
            
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.2 }}
                whileHover={{ scale: 1.02 }}
                className="bg-white p-5 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100"
              >
                <div className="flex items-start space-x-4">
                  <div className="bg-gray-100 p-3 rounded-lg flex-shrink-0">
                    <achievement.icon className="text-blue-500 text-xl" />
                  </div>
                  <div>
                    <h4 className="text-md font-semibold text-gray-900 mb-2">
                      {achievement.title}
                    </h4>
                    <p className="text-md text-black leading-relaxed">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Call to action
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="bg-gradient-to-r from-primary-500 to-primary-600 p-6 rounded-xl text-white"
            >
              <h4 className="text-lg font-semibold mb-2">Ready for New Challenges</h4>
              <p className="text-primary-100 mb-4">
                Looking forward to applying my skills and experience to contribute to innovative projects 
                and continue growing as a developer.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                className="bg-white text-primary-600 px-6 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              >
                Let's Connect
              </motion.button>
            </motion.div> */}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
