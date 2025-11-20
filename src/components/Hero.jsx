import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaCode, FaEnvelope, FaPhone } from 'react-icons/fa'
import { HiDownload } from 'react-icons/hi'
import { DeveloperIllustration } from './Illustrations'

const Hero = () => {
  const socialLinks = useMemo(
    () => [
      { icon: FaLinkedin, href: 'https://www.linkedin.com/in/saroj-kumar-profile-linkdin/', label: 'LinkedIn' },
      { icon: FaGithub, href: 'https://github.com/sarojkum822', label: 'GitHub' },
      { icon: FaCode, href: 'https://leetcode.com/u/sarojkum822/', label: 'LeetCode' },
    ],
    [],
  )

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gray-200/30 dark:bg-gray-100 dark:bg-white/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gray-300/20 dark:bg-gray-500/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
        <div className="grid md:grid-cols-2 gap-6 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="text-gray-700 dark:text-gray-400 font-mono text-sm font-medium">Hi, my name is</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl font-bold"
            >
              <span className="text-gray-900 dark:text-gray-100">Saroj Kumar</span>
              <br />
              <span className="text-gradient">Full Stack Developer</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-gray-700 dark:text-gray-400 text-lg max-w-xl leading-relaxed"
            >
              Building scalable web applications with MERN and Java ecosystems. 
              Passionate about clean code, performance optimization, and creating 
              exceptional user experiences.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#projects"
                className="px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-950 hover:bg-gray-800 dark:hover:bg-gray-100 rounded-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-gray-300 dark:hover:shadow-white/20"
              >
                View My Work
              </a>
              <a
                href="#hire"
                className="px-6 py-3 glass text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:text-white rounded-lg font-semibold transition-all duration-300 hover:scale-105 hover:bg-gray-200 dark:bg-white/10"
              >
                Hire Me
              </a>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault()
                  alert('Please add your resume Google Drive link in Hero.jsx')
                }}
                className="px-6 py-3 glass text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:text-white rounded-lg font-semibold transition-all duration-300 hover:scale-105 flex items-center gap-2"
              >
                <HiDownload /> Resume
              </a>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-6 text-sm text-gray-600 dark:text-gray-600 dark:text-gray-400"
            >
              <a href="mailto:sarojkum822@gmail.com" className="flex items-center gap-2 hover:text-gray-900 dark:hover:text-white transition-colors">
                <FaEnvelope /> sarojkum822@gmail.com
              </a>
              <a href="tel:+916205573763" className="flex items-center gap-2 hover:text-gray-900 dark:hover:text-white transition-colors">
                <FaPhone /> +91-6205573763
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex gap-4"
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 glass rounded-lg hover:bg-gray-200 dark:bg-white/10 transition-all duration-300 hover:scale-110"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                >
                  <social.icon className="text-xl text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:text-white" />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="hidden md:flex items-center justify-center"
          >
            <DeveloperIllustration className="w-full max-w-md h-auto" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero

