import { motion } from 'framer-motion'
import { FaCalendarAlt, FaMapMarkerAlt, FaExternalLinkAlt } from 'react-icons/fa'

const Experience = () => {
  const experience = {
    company: 'Egg-Bucket (Kacklewalls Nutrition Pvt. Ltd.)',
    role: 'Web Development Intern',
    period: '10th Nov 2024 – 11th May 2025',
    location: 'Bengaluru, India',
    website: 'https://egg-bucket.com',
    achievements: [
      'Contributed to both admin dashboard and customer-facing web app development.',
      'Built responsive "Order Now" page with cart functionality and SKU support.',
      'Used Firebase for authentication, real-time database sync, and cloud storage.',
      'Implemented live location fetching & address storage using browser geolocation API.',
      'Created "My Orders" section to show user order history.',
      'Built admin panel modules for sales insights and outlet management.',
      'Developed partner verification flow with secure ID upload & review.'
    ]
  }

  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gray-600 to-gray-800 dark:from-gray-400 dark:to-white mx-auto"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl p-8 md:p-12 max-w-4xl mx-auto card-hover"
        >
          <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">{experience.company}</h3>
              <p className="text-xl text-gray-700 dark:text-gray-300 mb-4">{experience.role}</p>
            </div>
            <a
              href={experience.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:text-white flex items-center gap-2 mb-4 md:mb-0"
            >
              <span>Visit Website</span>
              <FaExternalLinkAlt />
            </a>
          </div>

          <div className="flex flex-wrap gap-4 mb-8 text-gray-600 dark:text-gray-400">
            <div className="flex items-center gap-2">
              <FaCalendarAlt className="text-gray-700 dark:text-gray-300" />
              <span>{experience.period}</span>
            </div>
            <div className="flex items-center gap-2">
              <FaMapMarkerAlt className="text-gray-700 dark:text-gray-300" />
              <span>{experience.location}</span>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gray-200 mb-4">Key Achievements:</h4>
            <ul className="space-y-3">
              {experience.achievements.map((achievement, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3 text-gray-700 dark:text-gray-300"
                >
                  <span className="text-gray-700 dark:text-gray-300 mt-1.5">▹</span>
                  <span>{achievement}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience

