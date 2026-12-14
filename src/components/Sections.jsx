import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import { about, skills, projects, profile } from '../data'

export const reveal = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: .6 } }

export function Tilt({ children, className }) {
  const r = useRef()
  const move = (e) => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const b = r.current.getBoundingClientRect()
    const x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5
    r.current.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateZ(6px)`
  }
  return <div ref={r} className={className + ' tilt'} onMouseMove={move} onMouseLeave={() => (r.current.style.transform = '')}>{children}</div>
}

export function About() {
  return (
    <section id="about">
      <motion.div {...reveal}>
        <h2>About <span className="grad">Me</span></h2>
        <p style={{ color: 'var(--mute)', maxWidth: '65ch', marginBottom: 28 }}>{profile.intro} I am comfortable building frontends with HTML, CSS, JavaScript and ReactJS, I have built a backend with Flask and MySQL, and I am now learning Spring Boot and Data Structures and Algorithms.</p>
        <div className="grid">{about.map(([k, v]) => <div className="card" key={k}><small>{k}</small><b>{v}</b></div>)}</div>
      </motion.div>
    </section>
  )
}
export function Skills() {
  return (
    <section id="skills">
      <h2>Technical <span className="grad">Skills</span></h2>
      <div className="grid">
        {skills.map((s, i) => (
          <motion.div key={s.group} {...reveal} transition={{ duration: .5, delay: i * .05 }}>
            <Tilt className={'card' + (s.learning ? ' learning' : '')}>
              <h3 style={{ fontSize: '1.05rem', marginBottom: 8 }}>{s.group}</h3>
              {s.items.map((t) => <span className="badge" key={t}>{t}</span>)}
            </Tilt>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
export function Projects() {
  return (
    <section id="projects">
      <h2>Featured <span className="grad">Projects</span></h2>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))' }}>
        {projects.map((p) => (
          <motion.div key={p.title} {...reveal}>
            <Tilt className="card proj">
              <h3>{p.title}</h3><p>{p.desc}</p>
              {p.features.length > 0 && <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>}
              <div>{p.tech.map((t) => <span className="badge" key={t}>{t}</span>)}</div>
              <div className="btns" style={{ marginTop: 18 }}>
                <a className="btn primary" href={p.demo} target="_blank" rel="noreferrer"><ExternalLink size={16} />Live Demo</a>
                {p.github && <a className="btn" href={p.github} target="_blank" rel="noreferrer"><Github size={16} />GitHub</a>}
              </div>
            </Tilt>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
