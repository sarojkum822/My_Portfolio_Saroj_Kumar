import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaGraduationCap } from 'react-icons/fa'

const About = () => {
  const education = [
    {
      institution: 'CMR Institute of Technology',
      qualification: 'Bachelor of Engineering in Information Science and Engineering',
      score: 'CGPA: 6.6',
      location: 'Bengaluru, India'
    },
    {
      institution: 'G.A.J College of Toryahi',
      qualification: 'Higher Secondary',
      score: '65.5%',
      location: 'Madhubani, India'
    },
    {
      institution: 'Indian Public School',
      qualification: 'Secondary',
      score: 'CGPA: 9',
      location: 'Madhubani, India'
    }
  ]

  return (
    <section id="about" className="py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">About Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gray-600 to-gray-800 dark:from-gray-400 dark:to-white mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 items-start">
          {/* Summary */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl p-6 card-hover"
          >
            <h3 className="text-2xl font-bold mb-4 text-gray-700 dark:text-gray-300">Summary</h3>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              Full Stack Developer with 1+ year of experience in MERN and Java ecosystems. 
              Skilled in designing scalable web applications, working with RESTful APIs, and managing databases. 
              Passionate about clean code, performance optimization, and continuous learning.
            </p>
            <div className="mb-4 p-3 bg-gray-100 dark:bg-white/5 rounded-lg border border-gray-300 dark:border-white/10">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Experience</p>
              <p className="text-gray-700 dark:text-gray-300 font-semibold">1+ Year in Full Stack Development</p>
            </div>
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <FaMapMarkerAlt className="text-gray-700 dark:text-gray-300" />
              <span>Bengaluru, Karnataka, India</span>
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <h3 className="text-2xl font-bold mb-4 text-gray-700 dark:text-gray-300 flex items-center gap-2">
              <FaGraduationCap /> Education
            </h3>
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-xl p-4 card-hover"
              >
                <div className="mb-2">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{edu.institution}</h4>
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-2">{edu.qualification}</p>
                <div className="flex justify-between items-center text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-medium">{edu.score}</span>
                  <span className="flex items-center gap-1">
                    <FaMapMarkerAlt className="text-xs" />
                    {edu.location}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About

