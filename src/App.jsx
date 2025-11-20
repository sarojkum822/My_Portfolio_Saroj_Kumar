import { useState, useEffect, Suspense, lazy } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ScrollToTop from './components/ScrollToTop'
import ChatGuide from './components/ChatGuide'
import FloatingSocial from './components/FloatingSocial'
import { useVisitorTracking } from './hooks/useVisitorTracking'
import { usePushRegistration } from './hooks/usePushRegistration'

const Stats = lazy(() => import('./components/Stats'))
const About = lazy(() => import('./components/About'))
const Skills = lazy(() => import('./components/Skills'))
const SkillProgress = lazy(() => import('./components/SkillProgress'))
const Projects = lazy(() => import('./components/Projects'))
const Testimonials = lazy(() => import('./components/Testimonials'))
const Hire = lazy(() => import('./components/Hire'))
const Footer = lazy(() => import('./components/Footer'))

const SectionLoader = ({ label }) => (
  <div className="py-16 flex items-center justify-center text-sm font-medium text-gray-500 dark:text-gray-400">
    Loading {label}…
  </div>
)

function App() {
  const [loading, setLoading] = useState(true)

  useVisitorTracking()
  usePushRegistration()

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 200)
    return () => clearTimeout(timer)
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

      <Suspense fallback={<SectionLoader label="stats" />}>
        <Stats />
      </Suspense>

      <Suspense fallback={<SectionLoader label="about" />}>
        <About />
      </Suspense>

      <Suspense fallback={<SectionLoader label="skills" />}>
        <Skills />
      </Suspense>

      <Suspense fallback={<SectionLoader label="skill progress" />}>
        <SkillProgress />
      </Suspense>

      <Suspense fallback={<SectionLoader label="projects" />}>
        <Projects />
      </Suspense>

      <Suspense fallback={<SectionLoader label="testimonials" />}>
        <Testimonials />
      </Suspense>

      <Suspense fallback={<SectionLoader label="hire" />}>
        <Hire />
      </Suspense>

      <Suspense fallback={<SectionLoader label="footer" />}>
        <Footer />
      </Suspense>

      <ScrollToTop />
      <FloatingSocial />
      <ChatGuide />
    </div>
  )
}

export default App

