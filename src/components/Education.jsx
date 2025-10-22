import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, Calendar } from 'lucide-react';

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.3 });

  const education = [
    {
      degree: 'Upcode',
      institution: 'Vengara,Malappuram',
      period: '2024 - 2025',
      description: 'Full Stack Development with Java Spring Boot and React.js.'
    },
    {
      degree: 'Bachelor of Commerce (B.Com)',
      institution: 'Calicut University',
      period: '2018 - 2021',
      description: 'Completed bachelor\'s degree focusing on commerce and business fundamentals.'
    } 
  ];

  return (
    <section id="education" className="py-10 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10"
        >
          <h2 className="text-[25px] font-bold text-gray-900 mb-2">
            <span className="text-black">My <span className='text-blue-600'>Education</span></span>
          </h2>
          <p className="text-md md:text-md text-black max-w-2xl mx-auto mt-5">
            My educational journey and academic achievements
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-blue-200 hidden md:block"></div>
          
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`relative flex items-center mb-5 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              } flex-col md:flex-row`}
            >
              {/* Timeline dot */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-lg hidden md:block z-10"></div>
              
              {/* Content card */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className={`w-full md:w-5/12 shadow-lg cursor-pointer p-5 rounded-xl  hover:shadow-lg transition-all duration-300 ${
                  index % 2 === 0 ? 'md:mr-auto md:text-right' : 'md:ml-auto md:text-left'
                }`}
              >
                <div className="flex items-center mb-3 justify-start md:justify-start">
                  <GraduationCap className="text-blue-600 mr-2" size={24} />
                  <span className="text-blue-600 text-[12px] md:text-md font-semibold">{edu.period}</span>
                </div>
                
                <h3 className="text-md md:text-md font-bold text-gray-900 mb-2">{edu.degree}</h3>
                <h4 className="text-md md:text-md text-black  mb-3">{edu.institution}</h4>
                <p className="text-[13px] text-gray-600">{edu.description}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;