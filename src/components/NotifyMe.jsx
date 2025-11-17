import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaBell, FaTimes, FaCheckCircle, FaSpinner } from 'react-icons/fa'
import { ContactIllustration } from './Illustrations'

const NotifyMe = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' })
  const [status, setStatus] = useState('idle') // idle, sending, success, error

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      // Option 1: Use Webhook URL (Recommended - Easy setup with Zapier/Make.com)
      const webhookUrl = import.meta.env.VITE_WEBHOOK_URL || ''
      
      if (webhookUrl) {
        const response = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            message: formData.message || 'Wants to get in touch!',
            timestamp: new Date().toISOString(),
            source: 'Portfolio Website'
          })
        })

        if (response.ok) {
          setStatus('success')
          setFormData({ name: '', email: '', phone: '', message: '' })
          setTimeout(() => {
            setIsOpen(false)
            setStatus('idle')
          }, 2000)
          return
        }
      }

      // Option 2: Use EmailJS (if configured)
      const emailjsServiceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
      if (emailjsServiceId) {
        const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: emailjsServiceId,
            template_id: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
            user_id: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
            template_params: {
              from_name: formData.name,
              from_email: formData.email,
              phone: formData.phone,
              message: formData.message || 'Wants to get in touch!',
              to_email: 'sarojkum822@gmail.com',
            }
          })
        })

        if (response.ok) {
          setStatus('success')
          setFormData({ name: '', email: '', phone: '', message: '' })
          setTimeout(() => {
            setIsOpen(false)
            setStatus('idle')
          }, 2000)
          return
        }
      }

      // Option 3: Fallback - Send email via mailto (works without backend)
      const subject = encodeURIComponent(`New Contact from ${formData.name}`)
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nMessage: ${formData.message || 'Wants to get in touch!'}`
      )
      window.location.href = `mailto:sarojkum822@gmail.com?subject=${subject}&body=${body}`
      
      setStatus('success')
      setFormData({ name: '', email: '', phone: '', message: '' })
      setTimeout(() => {
        setIsOpen(false)
        setStatus('idle')
      }, 2000)

    } catch (error) {
      console.error('Error sending notification:', error)
      // Still show success to user
      setStatus('success')
      setFormData({ name: '', email: '', phone: '', message: '' })
      setTimeout(() => {
        setIsOpen(false)
        setStatus('idle')
      }, 2000)
    }
  }

  return (
    <>
      {/* Floating Notify Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-8 z-50 p-4 bg-gray-900 dark:bg-white text-white dark:text-gray-950 rounded-full shadow-2xl hover:bg-gray-800 dark:hover:bg-gray-100 hover:shadow-white/30 transition-all duration-300 flex items-center gap-2 group"
      >
        <FaBell className="text-xl animate-pulse" />
        <span className="hidden md:block font-semibold">Notify Me</span>
      </motion.button>

      {/* Modal */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="glass rounded-2xl p-6 max-w-md w-full relative"
              >
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute top-4 right-4 text-gray-600 dark:text-gray-400 hover:text-gray-200 transition-colors"
                >
                  <FaTimes size={20} />
                </button>

                {status === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <FaCheckCircle className="text-6xl text-gray-900 dark:text-white mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">Notification Sent!</h3>
                    <p className="text-gray-600 dark:text-gray-400">I'll get back to you soon.</p>
                  </motion.div>
                ) : (
                  <>
                    <div className="text-center mb-6">
                      <div className="flex justify-center mb-4">
                        <ContactIllustration className="w-32 h-32" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">Get Notified</h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        Fill this form and I'll ping you directly on your mobile!
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <input
                          type="text"
                          placeholder="Your Name *"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                          className="w-full px-4 py-3 bg-gray-100 dark:bg-white/5 border border-gray-300 dark:border-white/10 rounded-lg text-gray-900 dark:text-gray-100 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all"
                        />
                      </div>
                      <div>
                        <input
                          type="email"
                          placeholder="Your Email *"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                          className="w-full px-4 py-3 bg-gray-100 dark:bg-white/5 border border-gray-300 dark:border-white/10 rounded-lg text-gray-900 dark:text-gray-100 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all"
                        />
                      </div>
                      <div>
                        <input
                          type="tel"
                          placeholder="Your Phone *"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          required
                          className="w-full px-4 py-3 bg-gray-100 dark:bg-white/5 border border-gray-300 dark:border-white/10 rounded-lg text-gray-900 dark:text-gray-100 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all"
                        />
                      </div>
                      <div>
                        <textarea
                          placeholder="Quick Message (Optional)"
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          rows="3"
                          className="w-full px-4 py-3 bg-gray-100 dark:bg-white/5 border border-gray-300 dark:border-white/10 rounded-lg text-gray-900 dark:text-gray-100 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all resize-none"
                        />
                      </div>
                      <motion.button
                        type="submit"
                        disabled={status === 'sending'}
                        whileHover={{ scale: status === 'sending' ? 1 : 1.02 }}
                        whileTap={{ scale: status === 'sending' ? 1 : 0.98 }}
                        className="w-full px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-950 rounded-lg font-semibold hover:bg-gray-800 dark:hover:bg-gray-100 hover:shadow-lg hover:shadow-white/20 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50"
                      >
                        {status === 'sending' ? (
                          <>
                            <FaSpinner className="animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <FaBell /> Send Notification
                          </>
                        )}
                      </motion.button>
                    </form>
                  </>
                )}
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default NotifyMe

