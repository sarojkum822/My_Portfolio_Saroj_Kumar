import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaCode, FaEnvelope, FaHeart } from 'react-icons/fa'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: FaLinkedin, href: 'https://www.linkedin.com/in/saroj-kumar-profile-linkdin/', label: 'LinkedIn' },
    { icon: FaGithub, href: 'https://github.com/sarojkum822', label: 'GitHub' },
    { icon: FaCode, href: 'https://leetcode.com/u/sarojkum822/', label: 'LeetCode' },
    { icon: FaEnvelope, href: 'mailto:sarojkum822@gmail.com', label: 'Email' },
  ]

  return (
    <footer className="py-12 border-t border-gray-300 dark:border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gray-600 dark:text-gray-400 text-center md:text-left"
          >
            <p className="flex items-center gap-2 justify-center md:justify-start">
              Made with <FaHeart className="text-gray-600 dark:text-gray-400 animate-pulse" /> by Saroj Kumar
            </p>
            <p className="text-sm mt-1">© {currentYear} All rights reserved.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex gap-4"
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass rounded-lg hover:bg-white/20 transition-all duration-300 hover:scale-110"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.1 }}
              >
                <social.icon className="text-xl text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:text-white" />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

