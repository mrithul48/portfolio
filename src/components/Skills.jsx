import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaJava } from 'react-icons/fa'
import { 
  SiReact, 
  SiNextdotjs, 
  SiTypescript, 
  SiRedux, 
  SiTailwindcss, 
  SiMui,
  SiBootstrap,
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiSpring,
  SiPostgresql
} from 'react-icons/si';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.3 });
  
  const skills = [
    { name: 'Java', icon: FaJava, color: '#61DAFB' },
    { name: 'React.js', icon: SiReact, color: '#61DAFB' },
    { name: 'Next.js', icon: SiNextdotjs, color: '#000000' },
    { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
    { name: 'Redux', icon: SiRedux, color: '#764ABC' },
    { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
    { name: 'Material-UI', icon: SiMui, color: '#0081CB' },
    { name: 'Bootstrap', icon: SiBootstrap, color: '#7952B3' },
    { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
    { name: 'CSS3', icon: SiCss3, color: '#1572B6' },
    { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
    { name: 'Spring Boot', icon: SiSpring, color: '#6DB33F' },
    { name: 'PostgreSQL', icon: SiPostgresql, color: '#336791' }
  ];

  // Duplicate skills array for seamless loop
  const duplicatedSkills = [...skills, ...skills];

  return (
    <section id="skills" className="py-10 sm:py-20">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className=""
        >
          <div className="text-center flex flex-col items-center mb-10">
            <h2 className="text-[25px] font-bold text-black mb-4">
              Technical <span className="text-blue-600">Skills</span>
            </h2>
            <p className="text-[15px] text-gray-700 leading-relaxed mt-5 max-w-2xl">
              Crafting digital experiences with cutting-edge technologies and modern development tools.
            </p>
          </div>

          {/* Sliding Container */}
          <div className="relative overflow-hidden">
            <motion.div
              className="flex gap-8 p-5"
              animate={{
                x: [0, -1800] // Adjust based on your skill count and spacing
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 25,
                  ease: "linear"
                }
              }}
            >
              {duplicatedSkills.map((skill, index) => (
                <motion.div
                  key={`${skill.name}-${index}`}
                  whileHover={{ scale: 1.1, y: -8 }}
                  className="group relative backdrop-blur-sm p-6 rounded-2xl hover:shadow transition-all duration-300 border border-gray-200 flex-shrink-0 w-25 cursor-pointer"
                >
                  <div
                    className="w-16 h-16 mx-auto rounded-full flex items-center justify-center border-2 mb-4 bg-gradient-to-br from-white to-gray-50"
                    style={{ borderColor: skill.color }}
                  >
                    <skill.icon
                      size={32}
                      className="transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                      style={{ color: skill.color }}
                    />
                  </div>
                  <h4 className="text-sm font-semibold text-gray-800 text-center">
                    {skill.name}
                  </h4>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;