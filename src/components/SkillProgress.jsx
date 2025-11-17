import { motion } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'

const SkillProgress = ({ skill, percentage, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false)
  const [width, setWidth] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [])

  useEffect(() => {
    if (isVisible) {
      const duration = 2000
      const startTime = Date.now()
      const startWidth = 0

      const animate = () => {
        const now = Date.now()
        const progress = Math.min((now - startTime) / duration, 1)
        const easeOutQuart = 1 - Math.pow(1 - progress, 4)
        const currentWidth = startWidth + (percentage - startWidth) * easeOutQuart

        setWidth(currentWidth)

        if (progress < 1) {
          requestAnimationFrame(animate)
        } else {
          setWidth(percentage)
        }
      }

      requestAnimationFrame(animate)
    }
  }, [isVisible, percentage])

  return (
    <div ref={ref} className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <span className="text-gray-700 dark:text-gray-300 font-medium">{skill}</span>
        <span className="text-gray-900 dark:text-white font-semibold">{Math.round(width)}%</span>
      </div>
      <div className="h-2 bg-gray-300 dark:bg-white/10 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: isVisible ? `${width}%` : '0%' }}
          transition={{ duration: 2, delay, ease: 'easeOut' }}
          className="h-full bg-gradient-to-r from-gray-600 to-gray-800 dark:from-gray-400 dark:to-white rounded-full"
        />
      </div>
    </div>
  )
}

const SkillsProgress = () => {
  const topSkills = [
    { skill: 'React.js', percentage: 90 },
    { skill: 'Node.js', percentage: 85 },
    { skill: 'Java/Spring Boot', percentage: 80 },
    { skill: 'MongoDB', percentage: 85 },
    { skill: 'JavaScript (ES6+)', percentage: 90 },
    { skill: 'RESTful APIs', percentage: 88 }
  ]

  return (
    <section className="py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Core Expertise</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gray-600 to-gray-800 dark:from-gray-400 dark:to-white mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Proficiency levels in key technologies I work with daily
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <div className="glass rounded-2xl p-6 md:p-6">
            {topSkills.map((item, index) => (
              <SkillProgress
                key={item.skill}
                skill={item.skill}
                percentage={item.percentage}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default SkillsProgress

