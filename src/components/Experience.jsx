import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import { experience as x } from '../data'
import { reveal } from './Sections'

export default function Experience() {
  return (
    <section id="experience">
      <h2>Work <span className="grad">Experience</span></h2>
      <div className="timeline">
        <motion.span className="tl-line" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: .9 }} />
        <motion.article className="card tl-card" {...reveal}>
          <span className="tl-dot"><Briefcase size={16} /></span>
          <h3>{x.role}</h3>
          <p className="meta">{x.company} · {x.duration}</p>
          <ul>{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
        </motion.article>
      </div>
    </section>
  )
}
