import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaCheckCircle, FaTimes, FaEdit, FaRupeeSign } from 'react-icons/fa'

const Hire = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    amount: '',
    description: ''
  })
  const [showPayment, setShowPayment] = useState(false)

  const projectTypes = [
    'Full Stack Web Application',
    'Frontend Development',
    'Backend Development',
    'API Development',
    'Database Design',
    'UI/UX Implementation',
    'Other'
  ]

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!parseInt(formData.amount)) {
      alert('Please enter a valid amount')
      return
    }
    setShowPayment(true)
  }

  const calculatePaymentAmount = () => {
    return parseInt(formData.amount) || 0
  }

  const loadRazorpay = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(window.Razorpay)
        return
      }
      const script = document.createElement('script')
      script.src = 'https://checkout.razorpay.com/v1/checkout.js'
      script.onload = () => resolve(window.Razorpay)
      script.onerror = () => resolve(null)
      document.body.appendChild(script)
    })
  }

  const createRazorpayOrder = async (amount) => {
    // Try to create order via backend API (recommended for QR code support)
    try {
      const backendUrl = import.meta.env.VITE_BACKEND_URL || ''
      if (backendUrl) {
        const response = await fetch(`${backendUrl}/api/create-order`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ 
            amount: amount,
            currency: 'INR',
            receipt: `receipt_${Date.now()}_${formData.name}`
          })
        })
        
        if (response.ok) {
          const data = await response.json()
          return data.orderId
        }
      }
      // If no backend, return null (Razorpay will still work but QR might not show)
      return null
    } catch (error) {
      console.error('Error creating order:', error)
      // Continue without order_id - payment will still work
      return null
    }
  }

  const handlePayment = async () => {
    const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID
    if (!razorpayKey) {
      alert('Razorpay key is not configured. Please set VITE_RAZORPAY_KEY_ID in your .env file.')
      return
    }

    const Razorpay = await loadRazorpay()
    if (!Razorpay) {
      alert('Failed to load Razorpay. Please check your internet connection.')
      return
    }

    const amount = calculatePaymentAmount()
    if (amount <= 0) {
      alert('Please enter a valid amount')
      return
    }

    // Create order first (recommended for QR code support)
    const orderId = await createRazorpayOrder(amount)

    const options = {
      key: razorpayKey,
      amount: amount * 100, // Amount in paise
      currency: 'INR',
      name: 'Saroj Kumar - Full Stack Developer',
      description: `Support Contribution - ${formData.projectType || 'Portfolio Support'}`,
      order_id: orderId, // Add order_id if created via backend
      handler: function (response) {
        alert(`Payment Successful! Payment ID: ${response.razorpay_payment_id}`)
        console.log('Payment Response:', response)
        setShowPayment(false)
        setFormData({
          name: '',
          email: '',
          phone: '',
          projectType: '',
          amount: '',
          description: ''
        })
      },
      prefill: {
        name: formData.name,
        email: formData.email,
        contact: formData.phone
      },
      notes: {
        project_type: formData.projectType,
        description: formData.description,
        payment_type: 'donation'
      },
      theme: {
        color: '#0ea5e9'
      },
      modal: {
        ondismiss: function() {
          setShowPayment(false)
        }
      },
      // Enable all payment methods including UPI QR
      method: {
        upi: true,
        card: true,
        netbanking: true,
        wallet: true
      }
    }

    const razorpay = new Razorpay(options)
    razorpay.on('payment.failed', function (response) {
      alert(`Payment Failed: ${response.error.description}`)
      console.error('Payment Error:', response.error)
    })
    razorpay.open()
  }

  return (
    <section id="hire" className="py-12 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Hire Me for Your Project</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gray-600 to-gray-800 dark:from-gray-400 dark:to-white mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Pay what you feel is fair. Share a few details and contribute any amount that makes sense for you—no fixed budget required.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl p-6 md:p-6"
        >
          {!showPayment ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white dark:bg-white/5 border-2 border-gray-300 dark:border-white/10 rounded-lg text-gray-900 dark:text-gray-100 focus:outline-none focus:border-gray-500 dark:focus:border-white focus:ring-2 focus:ring-gray-300 dark:focus:ring-white/20 transition-all"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white dark:bg-white/5 border-2 border-gray-300 dark:border-white/10 rounded-lg text-gray-900 dark:text-gray-100 focus:outline-none focus:border-gray-500 dark:focus:border-white focus:ring-2 focus:ring-gray-300 dark:focus:ring-white/20 transition-all"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white dark:bg-white/5 border-2 border-gray-300 dark:border-white/10 rounded-lg text-gray-900 dark:text-gray-100 focus:outline-none focus:border-gray-500 dark:focus:border-white focus:ring-2 focus:ring-gray-300 dark:focus:ring-white/20 transition-all"
                    placeholder="+91-XXXXXXXXXX"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Project Type *
                  </label>
                  <select
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white dark:bg-white/5 border-2 border-gray-300 dark:border-white/10 rounded-lg text-gray-900 dark:text-gray-100 focus:outline-none focus:border-gray-500 dark:focus:border-white focus:ring-2 focus:ring-gray-300 dark:focus:ring-white/20 transition-all"
                  >
                    <option value="">Select Project Type</option>
                    {projectTypes.map((type) => (
                      <option key={type} value={type} className="bg-white dark:bg-gray-900">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Support Amount (₹) *
                </label>
                <div className="relative">
                  <FaRupeeSign className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-600 dark:text-gray-400" />
                  <input
                    type="number"
                    name="amount"
                    value={formData.amount}
                    onChange={handleInputChange}
                    required
                    min="50"
                    className="w-full pl-10 pr-4 py-3 bg-white dark:bg-white/5 border-2 border-gray-300 dark:border-white/10 rounded-lg text-gray-900 dark:text-gray-100 focus:outline-none focus:border-gray-500 dark:focus:border-white focus:ring-2 focus:ring-gray-300 dark:focus:ring-white/20 transition-all"
                    placeholder="Enter any amount you wish to contribute"
                  />
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                  100% flexible: contribute whatever amount feels right to you.
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Project Description *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 bg-gray-100 dark:bg-white/5 border border-gray-300 dark:border-white/10 rounded-lg text-gray-900 dark:text-gray-100 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all resize-none"
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full px-6 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-950 rounded-lg font-semibold hover:bg-gray-800 dark:hover:bg-gray-100 hover:shadow-lg hover:shadow-white/20 transition-all duration-300"
              >
                Proceed to Payment
              </motion.button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Confirm Your Contribution</h3>
                <button
                  onClick={() => setShowPayment(false)}
                  className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 transition-colors"
                >
                  <FaTimes size={20} />
                </button>
              </div>

              <div className="space-y-4 bg-gray-100 dark:bg-white/5 rounded-lg p-6 border border-gray-300 dark:border-white/10">
                <div className="flex justify-between text-gray-700 dark:text-gray-300">
                  <span>Support Amount:</span>
                  <span className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
                    ₹{calculatePaymentAmount().toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between text-gray-700 dark:text-gray-300">
                  <span>Purpose:</span>
                  <span className="text-gray-900 dark:text-gray-100">
                    {formData.projectType || 'General Support'}
                  </span>
                </div>
              </div>

              <div className="bg-gray-100 dark:bg-white/5 rounded-lg p-4 border border-gray-300 dark:border-white/10">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2 mb-2">
                  <FaEdit /> Update Amount
                </label>
                <div className="relative">
                  <FaRupeeSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-600 dark:text-gray-400" />
                  <input
                    type="number"
                    name="amount"
                    value={formData.amount}
                    onChange={handleInputChange}
                    min="50"
                    className="w-full pl-10 pr-4 py-2 bg-white dark:bg-white/5 border-2 border-gray-300 dark:border-white/10 rounded-lg text-gray-900 dark:text-gray-100 focus:outline-none focus:border-gray-500 dark:focus:border-white focus:ring-2 focus:ring-gray-300 dark:focus:ring-white/20 transition-all"
                    placeholder="Update amount"
                  />
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                  Adjust if you’d like to change your contribution before paying.
                </p>
              </div>

              <div className="bg-gray-200 dark:bg-white/10 border border-gray-400 dark:border-white/30 rounded-lg p-4">
                <div className="flex items-start gap-3 mb-3">
                  <FaCheckCircle className="text-gray-900 dark:text-white mt-1" />
                  <div className="flex-1">
                    <p className="font-semibold text-gray-700 dark:text-gray-300 mb-1">Thank you for the support!</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Your contribution keeps this work sustainable. Payments are secured via Razorpay.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <motion.button
                  onClick={handlePayment}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 px-6 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-950 rounded-lg font-semibold hover:bg-gray-800 dark:hover:bg-gray-100 hover:shadow-lg hover:shadow-white/20 transition-all duration-300"
                >
                  Pay Now
                </motion.button>
                <motion.button
                  onClick={() => setShowPayment(false)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-6 py-4 glass text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white rounded-lg font-semibold transition-all duration-300"
                >
                  Back
                </motion.button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}

export default Hire
