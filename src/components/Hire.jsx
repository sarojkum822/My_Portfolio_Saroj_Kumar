import { motion } from 'framer-motion'
import { FaEnvelope, FaCalendarAlt, FaHandshake } from 'react-icons/fa'

const Hire = () => {
  const mailTo =
    'mailto:sarojkum822@gmail.com?subject=Project%20Collaboration%20Request&body=Hi%20Saroj%2C%0A%0AI%20would%20love%20to%20collaborate%20with%20you%20on...'

  const reasons = [
    {
      icon: <FaEnvelope className="text-xl text-purple-500" />,
      title: 'Fast response',
      description: "You’ll get a reply within one business day with next steps.",
    },
    {
      icon: <FaCalendarAlt className="text-xl text-purple-500" />,
      title: 'Flexible slots',
      description: 'Schedule a quick call or keep it async—whatever works for you.',
    },
    {
      icon: <FaHandshake className="text-xl text-purple-500" />,
      title: 'Tailored proposal',
      description: 'Share scope, budget, and timeline to receive a detailed plan.',
    },
  ]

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
            <span className="text-gradient">Collaborate With Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gray-600 to-gray-800 dark:from-gray-400 dark:to-white mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            If you’d like to hire me, just send an email. No payment forms, no friction—your default mail app will open
            with the essentials pre-filled so we can start planning immediately.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-3xl p-8 space-y-10"
        >
          <div className="flex flex-col items-center text-center space-y-4">
            <p className="text-lg text-gray-700 dark:text-gray-300">
              Tap the button below—your device will open a new email to sarojkum822@gmail.com. Add your project details,
              and I’ll get back to you within 24 hours.
            </p>
            <motion.a
              href={mailTo}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 rounded-full bg-purple-600 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-purple-500/30 transition hover:bg-purple-500"
            >
              <FaEnvelope />
              Email Saroj Now
            </motion.a>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Prefer LinkedIn? Ping me anytime at{' '}
              <a
                className="text-purple-600 dark:text-purple-400 underline underline-offset-4"
                href="https://www.linkedin.com/in/saroj-kumar-profile-linkdin/"
                target="_blank"
                rel="noreferrer"
              >
                linkedin.com/in/saroj-kumar-profile-linkdin
              </a>
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {reasons.map((reason) => (
              <div
                key={reason.title}
                className="rounded-2xl border border-white/20 bg-white/70 px-4 py-5 text-left shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-300">
                  {reason.icon}
                </div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-white">{reason.title}</h3>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{reason.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hire

