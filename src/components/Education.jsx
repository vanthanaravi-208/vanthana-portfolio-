import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { education } from '../data'
import { reveal, Tilt } from './Sections'

export default function Education() {
  return (
    <section id="education">
      <h2>My <span className="grad">Education</span></h2>
      <div className="grid">
        {education.map((e, i) => (
          <motion.div key={e.degree} {...reveal} transition={{ duration: .5, delay: i * .08 }}>
            <Tilt className={'card edu' + (e.main ? ' main' : '')}>
              <GraduationCap size={26} color="var(--accent2)" />
              <h3>{e.degree}</h3>
              <p>{e.school}</p>
              <span className="badge">{e.year}</span><span className="badge">{e.score}</span>
            </Tilt>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
