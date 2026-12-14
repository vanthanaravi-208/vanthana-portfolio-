import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import { About, Skills, Projects } from './components/Sections'
import Experience from './components/Experience'
import Education from './components/Education'
import Resume from './components/Resume'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark')
  const [loading, setLoading] = useState(true)
  const [pos, setPos] = useState({ x: -300, y: -300 })
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('theme', theme) }, [theme])
  useEffect(() => { const t = setTimeout(() => setLoading(false), 1200); return () => clearTimeout(t) }, [])
  useEffect(() => {
    if (matchMedia('(pointer: coarse)').matches) return
    const m = (e) => setPos({ x: e.clientX, y: e.clientY })
    addEventListener('mousemove', m); return () => removeEventListener('mousemove', m)
  }, [])
  return (
    <>
      <div className="bg-glow" /><div className="glow-cursor" style={{ left: pos.x, top: pos.y }} />
      <AnimatePresence>{loading && <motion.div className="loader" exit={{ opacity: 0 }}><span className="grad">VR</span></motion.div>}</AnimatePresence>
      <Nav theme={theme} toggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
      <main>
        <Hero /><About /><Skills /><Experience /><Education /><Projects /><Resume /><Contact />
      </main>
      <Footer />
      <a href="#home" className="icon-btn top" aria-label="Back to top"><ArrowUp size={18} /></a>
    </>
  )
}
