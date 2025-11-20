import { motion } from 'framer-motion'
import { FaHeart } from 'react-icons/fa'

const Footer = () => {
  const currentYear = new Date().getFullYear()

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

        </div>
      </div>
    </footer>
  )
}

export default Footer

