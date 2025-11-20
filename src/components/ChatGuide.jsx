import { useState, useEffect, useRef } from 'react'

const quickTopics = [
  {
    id: 'services',
    label: 'What I do',
    prompt: 'Tell me about your services.',
    response:
      "I'm a full-stack engineer focused on building fast, accessible web experiences. I specialize in React, Node.js, and cloud-native solutions tailored for growing startups.",
  },
  {
    id: 'experience',
    label: 'Experience',
    prompt: 'How much experience do you have?',
    response:
      'I have multiple years of hands-on experience leading end-to-end product builds, collaborating with cross-functional teams, and shipping production-ready solutions.',
  },
  {
    id: 'projects',
    label: 'Projects',
    prompt: 'Show me highlight projects.',
    response:
      'I’ve delivered SaaS dashboards, real-time visualizations, and scalable portfolio websites. Scroll down to the Projects section for detailed case studies.',
  },
  {
    id: 'hire',
    label: 'Hire process',
    prompt: 'How can I collaborate with you?',
    response:
      'Tap the Hire section or use the contact form. Share project scope, budget, and timeline so I can respond with a tailored proposal.',
  },
  {
    id: 'contact',
    label: 'Contact options',
    prompt: 'How do I reach you quickly?',
    response:
      'You can email me at sarojkum822@gmail.com, ping me on LinkedIn, or submit the contact form on this page—whatever is fastest for you.',
  },
]

const ChatGuide = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: 'Hey there! 👋 Need a quick overview? Choose a topic below and I’ll drop the highlights right here.',
    },
  ])
  const messageListRef = useRef(null)

  useEffect(() => {
    if (!messageListRef.current) return

    messageListRef.current.scrollTo({
      top: messageListRef.current.scrollHeight,
      behavior: 'smooth',
    })
  }, [messages, isOpen])

  const handleTopicSelect = (topic) => {
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: topic.prompt },
      { role: 'bot', text: topic.response },
    ])
  }

  return (
    <div className="fixed right-4 bottom-16 sm:bottom-10 z-50 flex flex-col items-end">
      {isOpen ? (
        <div className="w-80 rounded-3xl bg-white/90 text-gray-900 shadow-2xl ring-1 ring-black/5 backdrop-blur dark:bg-gray-950/90 dark:text-gray-100 dark:ring-white/10">
          <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100 dark:border-gray-800">
            <p className="text-sm font-semibold tracking-wide uppercase text-gray-500 dark:text-gray-400">
              Quick Chat
            </p>
            <button
              onClick={() => setIsOpen(false)}
              className="text-xs font-medium text-gray-400 transition hover:text-gray-700 dark:hover:text-gray-200"
            >
              Close
            </button>
          </div>

          <div
            ref={messageListRef}
            className="max-h-64 space-y-3 overflow-y-auto px-5 py-4 text-sm"
          >
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`flex ${message.role === 'bot' ? 'justify-start' : 'justify-end'}`}
              >
                <p
                  className={`rounded-2xl px-3 py-2 leading-relaxed ${
                    message.role === 'bot'
                      ? 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-100'
                      : 'bg-purple-600 text-white'
                  }`}
                >
                  {message.text}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2 border-t border-gray-100 px-4 py-4 text-xs font-medium text-gray-600 dark:border-gray-800 dark:text-gray-300">
            {quickTopics.map((topic) => (
              <button
                key={topic.id}
                onClick={() => handleTopicSelect(topic)}
                className="rounded-2xl border border-gray-200 px-3 py-2 text-left transition hover:bg-purple-50 hover:text-purple-600 dark:border-gray-800 dark:hover:bg-gray-900/80"
              >
                {topic.label}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 rounded-full bg-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-600/30 transition hover:bg-purple-500"
        >
          Need info fast?
          <span className="text-lg">💬</span>
        </button>
      )}
    </div>
  )
}

export default ChatGuide


