import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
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
    { name: 'Java', icon: SiJavascript, color: '#ED8B00' },
    { name: 'Spring Boot', icon: SiSpring, color: '#6DB33F' },
    { name: 'PostgreSQL', icon: SiPostgresql, color: '#336791' }
  ];

  // Categories removed as per requirement to show skills without categorization

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section id="skills" >
      <div >
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="mb-5" 
        >
          <div className="text-center flex flex-col items-center">
            <div className="flex flex-col items-center mb-10">
              <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
                Technical <span className="text-blue-600">Skill</span>
              </h2>
              <div className="w-24 h-1 bg-blue-600"></div>
              <p className="text-md md:text-md text-black leading-relaxed mt-5">
                Crafting digital experiences with cutting-edge technologies and modern development tools.
              </p>
            </div>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="lg:col-span-2 grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 xl:grid-cols-10 gap-5"
            >
              {skills.map((skill) => (
                <motion.div
                  key={skill.name}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -4 }}
                  className="group relative backdrop-blur-sm  rounded-2xl hover:shadow-xl transition-all duration-300 border border-white/20 text-center"
                >
                  <div
                    className="w-10 h-10 mx-auto rounded-full flex items-center justify-center border-2 mb-4"
                    style={{ borderColor: skill.color, background: 'linear-gradient(135deg, #ffffff, #f8fafc)' }}
                  >
                    <skill.icon
                      size={25}
                      className="transition-transform duration-300 group-hover:scale-110"
                      style={{ color: skill.color }}
                    />
                  </div>
                  <h4 className="text-sm md:text-sm text-black">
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