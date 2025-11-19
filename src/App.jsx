import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import About from './components/About'
import Skills from './components/Skills'
import SkillProgress from './components/SkillProgress'
import Projects from './components/Projects'
import Testimonials from './components/Testimonials'
import Hire from './components/Hire'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import NotifyMe from './components/NotifyMe'
import ChatBot from './components/ChatBot'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(false)
  }, [])

  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-gray-200 dark:bg-gray-950">
        <div className="w-16 h-16 border-4 border-gray-900 dark:border-white border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-200 via-gray-100 to-gray-200 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 transition-colors duration-300">
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Skills />
      <SkillProgress />
      <Projects />
      <Testimonials />
      <Hire />
      <ContactForm />
      <Footer />
      <ScrollToTop />
      <NotifyMe />
      <ChatBot />
    </div>
  )
}

export default App

