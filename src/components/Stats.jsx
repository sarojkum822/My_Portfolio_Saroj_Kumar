import { motion } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import { FaCode, FaProjectDiagram, FaUsers, FaAward } from 'react-icons/fa'

const Stats = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  const stats = [
    {
      icon: FaCode,
      value: 50,
      suffix: '+',
      label: 'Projects Completed',
      description: 'From web apps to mobile solutions'
    },
    {
      icon: FaProjectDiagram,
      value: 1,
      suffix: '+',
      label: 'Year Experience',
      description: 'Building scalable applications'
    },
    {
      icon: FaUsers,
      value: 20,
      suffix: '+',
      label: 'Happy Clients',
      description: 'Satisfied with my work'
    },
    {
      icon: FaAward,
      value: 100,
      suffix: '%',
      label: 'Client Satisfaction',
      description: 'Quality delivered every time'
    }
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  const Counter = ({ end, suffix, duration = 2000 }) => {
    const [count, setCount] = useState(0)
    const countRef = useRef(null)

    useEffect(() => {
      if (!isVisible) return

      const startTime = Date.now()
      const startValue = 0

      const updateCount = () => {
        const now = Date.now()
        const progress = Math.min((now - startTime) / duration, 1)
        
        // Easing function for smooth animation
        const easeOutQuart = 1 - Math.pow(1 - progress, 4)
        const currentValue = Math.floor(startValue + (end - startValue) * easeOutQuart)
        
        setCount(currentValue)

        if (progress < 1) {
          countRef.current = requestAnimationFrame(updateCount)
        } else {
          setCount(end)
        }
      }

      countRef.current = requestAnimationFrame(updateCount)

      return () => {
        if (countRef.current) {
          cancelAnimationFrame(countRef.current)
        }
      }
    }, [isVisible, end, duration])

    return (
      <span className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white">
        {count}{suffix}
      </span>
    )
  }

  return (
    <section ref={sectionRef} className="py-12 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">By The Numbers</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gray-600 to-gray-800 dark:from-gray-400 dark:to-white mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Quantifying impact through measurable achievements and consistent delivery
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass rounded-2xl p-6 text-center card-hover group"
            >
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-gray-300 dark:bg-white/10 rounded-full group-hover:bg-gray-400 dark:group-hover:bg-white/20 transition-all duration-300">
                  <stat.icon className="text-3xl text-gray-900 dark:text-white" />
                </div>
              </div>
              <div className="mb-2">
                {isVisible && <Counter end={stat.value} suffix={stat.suffix} />}
              </div>
              <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">{stat.label}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{stat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats

