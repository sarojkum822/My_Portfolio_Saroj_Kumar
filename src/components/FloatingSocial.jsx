import { motion } from 'framer-motion'
import { FaLinkedin, FaGithub, FaCode, FaEnvelope } from 'react-icons/fa'

const links = [
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/saroj-kumar-profile-linkdin/', label: 'LinkedIn' },
  { icon: FaGithub, href: 'https://github.com/sarojkum822', label: 'GitHub' },
  { icon: FaCode, href: 'https://leetcode.com/u/sarojkum822/', label: 'LeetCode' },
  { icon: FaEnvelope, href: 'mailto:sarojkum822@gmail.com', label: 'Email' },
]

const FloatingSocial = () => {
  return (
    <div className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col gap-3">
      {links.map((link, idx) => (
        <motion.a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 rounded-2xl bg-white/90 text-gray-900 shadow-lg ring-1 ring-black/5 dark:bg-gray-900/90 dark:text-white dark:ring-white/10 hover:bg-purple-50 dark:hover:bg-gray-800 transition-all duration-200"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 + idx * 0.1 }}
          whileHover={{ scale: 1.05 }}
        >
          <link.icon />
        </motion.a>
      ))}
    </div>
  )
}

export default FloatingSocial

