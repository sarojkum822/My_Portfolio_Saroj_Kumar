import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import { ProjectIllustration } from './Illustrations'

const Projects = () => {
  const projects = [
    {
      title: 'Job Portal',
      year: '2024',
      description: 'Scalable full-stack job portal with React.js frontend and Spring Boot backend. Features JWT authentication, role-based access control, and real-time job tracking.',
      tech: ['React.js', 'Spring Boot', 'RESTful APIs', 'JWT Authentication', 'Tailwind CSS'],
      github: 'https://github.com/sarojkum822',
      live: null
    },
    {
      title: 'Notify - A Reminder App',
      year: '2024',
      description: 'Full-stack notification system with microservices architecture. Integrated Twilio & Gmail APIs for multi-channel notifications with 99.9% delivery rate.',
      tech: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Twilio API', 'OAuth 2.0'],
      github: 'https://github.com/sarojkum822',
      live: null
    },
    {
      title: 'Egg-Bucket Live Website',
      year: '2024-2025',
      description: 'Production e-commerce web application with admin dashboard, order management, and real-time features built with Firebase.',
      tech: ['React.js', 'Firebase', 'Geolocation API', 'Real-time Database'],
      github: null,
      live: 'https://egg-bucket.com'
    }
  ]

  return (
    <section id="projects" className="py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <div className="flex justify-center mb-6">
            <ProjectIllustration className="w-32 h-32 opacity-60" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gray-600 to-gray-800 dark:from-gray-400 dark:to-white mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass rounded-2xl p-6 card-hover group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gray-200 dark:bg-white/10 rounded-full blur-3xl -z-0"></div>
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 group-hover:text-gray-700 dark:text-gray-300 transition-colors">
                    {project.title}
                  </h3>
                  <span className="text-xs text-gray-700 dark:text-gray-300 font-mono">{project.year}</span>
                </div>
                
                <p className="text-gray-700 dark:text-gray-400 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2 py-1 bg-gray-200 dark:bg-white/5 border border-gray-300 dark:border-white/10 rounded text-xs text-gray-700 dark:text-gray-400 font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-gray-700 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors text-sm font-medium"
                    >
                      <FaGithub /> Code
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-gray-700 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors text-sm font-medium"
                    >
                      <FaExternalLinkAlt /> Live
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects

