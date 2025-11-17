import { motion } from 'framer-motion'
import { FaQuoteLeft, FaStar } from 'react-icons/fa'
import { useState } from 'react'

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      name: 'Client Name',
      role: 'Project Manager',
      company: 'Tech Company',
      content: 'Saroj delivered exceptional work on our project. His attention to detail and technical expertise made the development process smooth and efficient.',
      rating: 5,
      image: '👤'
    },
    {
      name: 'Client Name',
      role: 'CEO',
      company: 'Startup Inc',
      content: 'Working with Saroj was a great experience. He understood our requirements quickly and delivered a scalable solution that exceeded our expectations.',
      rating: 5,
      image: '👤'
    },
    {
      name: 'Client Name',
      role: 'Product Owner',
      company: 'Digital Agency',
      content: 'Professional, reliable, and technically sound. Saroj consistently delivered high-quality code and was always responsive to feedback.',
      rating: 5,
      image: '👤'
    }
  ]

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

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
            <span className="text-gradient">What Clients Say</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gray-600 to-gray-800 dark:from-gray-400 dark:to-white mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Trusted by clients worldwide for delivering exceptional results
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="glass rounded-2xl p-6 md:p-6"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="text-4xl">{testimonials[currentIndex].image}</div>
              <div className="flex-1">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400 text-sm" />
                  ))}
                </div>
                <FaQuoteLeft className="text-gray-900 dark:text-white text-2xl mb-4 opacity-50" />
                <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-6">
                  "{testimonials[currentIndex].content}"
                </p>
                <div>
                  <h4 className="text-gray-900 dark:text-white font-semibold text-lg">
                    {testimonials[currentIndex].name}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {testimonials[currentIndex].role} at {testimonials[currentIndex].company}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-gray-700 dark:bg-white w-8'
                    : 'bg-gray-400 dark:bg-white/30 w-2 hover:bg-gray-600 dark:hover:bg-white/50'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          {/* Auto-rotate */}
          <div className="mt-8 text-center">
            <button
              onClick={nextTestimonial}
              className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:text-white transition-colors text-sm"
            >
              Next →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials

