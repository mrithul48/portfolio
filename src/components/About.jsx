import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.3 });

  return (
    <section id="about" className="py-10 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10"
        >
          <h2 className="text-[25px] font-bold text-gray-900 mb-4">
            About <span className="text-blue-600">Me</span>
          </h2>
        </motion.div>
        <div className=" gap-20 items-center text-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-[15px] text-gray-600 leading-relaxed">
              Hi, I'm Mrithul, a passionate Full Stack Developer specializing in
              scalable backend systems with Java Spring Boot and modern,
              responsive frontend applications using React.js. I have hands-on
              experience in Java Spring Boot from Upcode and have worked on
              real-world projects like a Hotel Booking App, focusing on clean,
              efficient code and seamless user experiences.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
