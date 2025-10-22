import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, MapPin, Github, Linkedin, Send, Phone } from 'lucide-react';
import { BsWhatsapp } from 'react-icons/bs';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.3 });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // const contactInfo = [
  //   {
  //     icon: Mail,
  //     title: 'Email',
  //     value: 'mrithulmridhu6@gmail.com',
  //     href: 'mailto:mrithulmridhu6@gmail.com'
  //   },
  //   {
  //     icon: Github,
  //     title: 'GitHub',
  //     value: 'github.com/mrithul48',
  //     href: 'https://github.com/mrithul48'
  //   },
  //   {
  //     icon: Linkedin,
  //     title: 'LinkedIn',
  //     value: 'linkedin.com/in/mrithul',
  //     href: 'https://www.linkedin.com/in/mrithul-m-3693b6344/'
  //   },
  //   {
  //     icon: MapPin,
  //     title: 'Location',
  //     value: 'Malappuram, Kerala',
  //     href: null
  //   },
  //   {
  //     icon: BsWhatsapp,
  //     title: 'Whatsapp',
  //     value: '9778215489',
  //     href: 'https://whatsapp.com/in/mrithul'
  //   }
  // ];

  return (
    <section id="contact" className="py-10 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-[25px]  font-bold text-gray-900 mb-4">
            Get In <span className="text-blue-600">Touch</span>
          </h2>
          <p className="text-[15px] text-black mx-auto">
            I'm always interested in hearing about new opportunities and interesting projects.
            Let's connect and discuss how we can work together!
          </p>
        </motion.div>

        <div >
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Send Message</h3>
            <form onSubmit={handleSubmit} className=" p-4 rounded-xl">

              <div className='grid gap-5 grid-cols-12'>
                <div className="mb-6 col-span-6">
                  <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 outline-none rounded-lg "
                    placeholder="Enter your name"
                  />
                </div>

                <div className="mb-6 col-span-6">
                  <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 outline-none rounded-lg " placeholder="Enter your email"
                  />
                </div>
              </div>
              <div className="mb-6">
                <label htmlFor="message" className="block text-gray-700 font-semibold mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 border border-gray-300 outline-none rounded-lg " placeholder="Write your message here..."
                ></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className=" bg-blue-600 sm:w-52 w-full  hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
              >
                <Send size={20} />
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;