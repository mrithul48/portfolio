import hotelimg from '../../public/hotel_booking_app.png'
import foodimg from '../../public/food.png'



export const projects = [
    {
      title: 'Hotel Booking App',
      description:
        'Developed a full-stack Hotel Booking Application using Spring Boot, Next.js, Tailwind CSS, and PostgreSQL for hotel management and booking functionality.',
      technologies: ['Spring Boot', 'Next.js', 'PostgreSQL', 'REST API', 'JWT', 'Tailwind CSS'],
      image:
        hotelimg,
      githubUrl: 'https://github.com/mrithul48/kerago-hotel_booking_app--java-springboot-',
      liveUrl: 'https://kerago-hotel-booking-app-next-js-fr.vercel.app/'
    },
    {
      title: 'Food application',
      description:
        'This is a simple and responsive Food Ordering Application frontend built using React, Context API, and CSS.',
      technologies: ['React.js', 'context api','css '],
      image:
        foodimg,
      githubUrl: 'https://github.com/mrithul48/tomato-food-app/tree/food-app/frontend',
      liveUrl: 'https://tomato-food-app-delta.vercel.app/'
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
    },
    {
      title: 'Weather Dashboard',
      description:
        'Real-time weather application with location search and 7-day forecast.',
      technologies: ['React.js', 'OpenWeather API', 'Chart.js', 'CSS3'],
      image:
        'https://images.unsplash.com/photo-1592210454359-9043f067919b?q=80&w=1200&auto=format&fit=crop',
      githubUrl: 'https://github.com/yourname/weather-app',
      liveUrl: 'https://weather-app.vercel.app/'
    },
    {
      title: 'Social Media App',
      description:
        'Social platform with posts, likes, comments, and real-time notifications.',
      technologies: ['Node.js', 'Express', 'MongoDB', 'Socket.io', 'React.js'],
      image:
        'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1200&auto=format&fit=crop',
      githubUrl: 'https://github.com/yourname/social-app',
      liveUrl: 'https://social-app.vercel.app/'
    }
  ];

  export default projects;