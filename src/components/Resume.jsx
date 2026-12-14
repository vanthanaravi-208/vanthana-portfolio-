import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Download, FileText } from 'lucide-react'
import { reveal } from './Sections'

const FILE = '/Vanthana_R_Resume.pdf'
export default function Resume() {
  const [found, setFound] = useState(null)
  useEffect(() => {
    fetch(FILE, { method: 'HEAD' }).then((r) => setFound(r.ok && (r.headers.get('content-type') || '').includes('pdf'))).catch(() => setFound(false))
  }, [])
  return (
    <section id="resume">
      <h2>My <span className="grad">Resume</span></h2>
      <motion.div className="card resume" {...reveal}>
        <FileText size={40} color="var(--accent2)" />
        <div>
          <h3>Vanthana R – Software Developer Fresher</h3>
          <p>B.Tech Information Technology graduate. Java, Python, React, Flask and MySQL.</p>
          {found === false && <p className="note">Resume file not found yet. Place your PDF at <code>public/Vanthana_R_Resume.pdf</code>.</p>}
        </div>
        <a className="btn primary" href={FILE} download="Vanthana_R_Resume.pdf"><Download size={18} />Download Resume</a>
      </motion.div>
      {found && <iframe className="pdf" src={FILE + '#toolbar=0'} title="Resume preview" loading="lazy" />}
    </section>
  )
}
