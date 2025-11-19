import { useState, useRef, useEffect } from 'react'
import { FiMessageCircle, FiSend, FiX } from 'react-icons/fi'

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'bot', text: "Hi there! I'm your AI assistant powered by Gemini. Ask me anything about Saroj's work, skills, or projects." }
  ])
  const [input, setInput] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [error, setError] = useState('')
  const bottomRef = useRef(null)
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, isOpen])

  const handleSend = async () => {
    if (!input.trim() || isSending) return

    if (!apiKey) {
      setError('Gemini API key is missing. Please add VITE_GEMINI_API_KEY to your environment variables.')
      return
    }

    const userMessage = { role: 'user', text: input.trim() }
    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsSending(true)
    setError('')

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `You are an AI assistant helping users learn about Saroj Kumar's portfolio, projects, and services. Keep answers concise and friendly. Question: ${userMessage.text}`
                  }
                ]
              }
            ]
          })
        }
      )

      if (!response.ok) {
        throw new Error('Unable to get a response from Gemini')
      }

      const data = await response.json()
      const botText =
        data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "I'm sorry, I couldn't find an answer to that."

      setMessages((prev) => [...prev, { role: 'bot', text: botText }])
    } catch (err) {
      console.error(err)
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setIsSending(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="p-4 rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 shadow-2xl hover:scale-105 transition-transform"
          aria-label="Open chat assistant"
        >
          <FiMessageCircle size={24} />
        </button>
      )}

      {isOpen && (
        <div className="w-80 sm:w-96 h-[480px] bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-3xl shadow-2xl flex flex-col">
          <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-800 px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-gray-900 dark:text-white">Ask Saroj's AI Assistant</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Powered by Google Gemini</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 text-gray-500 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white transition-colors"
              aria-label="Close chat"
            >
              <FiX size={18} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                    message.role === 'user'
                      ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-900'
                      : 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-100'
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}
            {isSending && (
              <div className="text-sm text-gray-500 dark:text-gray-400">Thinking...</div>
            )}
            <div ref={bottomRef} />
          </div>

          {error && <p className="px-4 text-xs text-red-500">{error}</p>}

          <div className="border-t border-gray-200 dark:border-gray-800 px-4 py-3">
            <div className="flex items-end gap-2">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                rows={2}
                placeholder="Ask about projects, skills, availability..."
                className="flex-1 resize-none rounded-2xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-400 dark:focus:ring-white/30"
              />
              <button
                onClick={handleSend}
                disabled={isSending || !input.trim()}
                className="p-3 rounded-2xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 transition-transform"
                aria-label="Send message"
              >
                <FiSend size={18} />
              </button>
            </div>
            <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-2">
              Responses are AI-generated by Gemini. Please verify important information.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default ChatBot
