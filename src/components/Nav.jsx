import { useEffect, useState } from 'react'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { nav } from '../data'
const id = (n) => n.toLowerCase().replace(' ', '-')
export default function Nav({ theme, toggle }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    nav.forEach((n) => { const el = document.getElementById(id(n)); el && io.observe(el) })
    return () => io.disconnect()
  }, [])
  return (
    <nav aria-label="Main">
      <a href="#home" className="grad" style={{ fontFamily: 'Sora', fontWeight: 800 }}>Vanthana R</a>
      <ul className={open ? 'open' : ''}>
        {nav.map((n) => <li key={n}><a href={'#' + id(n)} className={active === id(n) ? 'on' : ''} onClick={() => setOpen(false)}>{n}</a></li>)}
      </ul>
      <div style={{ display: 'flex', gap: 8 }}>
        <button className="icon-btn" onClick={toggle} aria-label="Toggle dark and light mode">{theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}</button>
        <button className="icon-btn burger" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X size={18} /> : <Menu size={18} />}</button>
      </div>
    </nav>
  )
}
