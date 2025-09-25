import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.3 });

  const projects = [
    {
      title: 'Hotel Booking App',
      description:
        'Full‑stack booking platform with authentication, real‑time availability, and admin dashboard.',
      technologies: ['Spring Boot', 'React.js', 'PostgreSQL', 'REST API', 'JWT', 'Tailwind CSS'],
      image:
        'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1200&auto=format&fit=crop',
      githubUrl: 'https://github.com/yourname/hotel-booking',
      liveUrl: 'https://hotel-booking.vercel.app/'
    },
    {
      title: 'E‑Commerce Store',
      description:
        'Responsive storefront with product listing, cart, and checkout flow integrated with APIs.',
      technologies: ['React.js', 'Redux', 'Tailwind CSS', 'Stripe API'],
      image:
        'https://images.unsplash.com/photo-1516245834210-c4c142787335?q=80&w=1200&auto=format&fit=crop',
      githubUrl: 'https://github.com/yourname/ecommerce-store',
      liveUrl: 'https://ecommerce-store.vercel.app/'
    },
    {
      title: 'Task Manager',
      description:
        'Kanban-style task management app with drag & drop and persistent storage.',
      technologies: ['React.js', 'TypeScript', 'Tailwind CSS', 'Dnd-kit'],
      image:
        'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200&auto=format&fit=crop',
      githubUrl: 'https://github.com/yourname/task-manager',
      liveUrl: 'https://task-manager.vercel.app/'
    },
    {
      title: 'Portfolio Website',
      description:
        'Personal portfolio to showcase projects, skills, and contact information.',
      technologies: ['Vite', 'React.js', 'Framer Motion', 'Tailwind CSS'],
      image:
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop',
      githubUrl: 'https://github.com/yourname/portfolio',
      liveUrl: 'https://your-portfolio.vercel.app/'
    }
  ];

  // Deprecated helpers removed (status/type), simplified card layout

  return (
    <section id="projects" className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            My <span className="text-blue-600">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-md md:text-md text-black mx-auto">
            Here are some of the projects I've worked on that showcase my skills and experience
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden border border-slate-100"
            >
              {/* Image on top */}
              <div className="w-full h-48 md:h-56 bg-slate-100 overflow-hidden">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="bg-blue-50 text-blue-600 px-2.5 py-1 rounded-full text-xs font-medium border border-blue-100">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <motion.a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-900 text-white text-sm hover:bg-black transition-colors"
                  >
                    <Github size={18} /> Code
                  </motion.a>

                  <motion.a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-600 text-white text-sm hover:bg-blue-700 transition-colors"
                  >
                    <ExternalLink size={18} /> Live
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;