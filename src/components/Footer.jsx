import { Github, Linkedin, Mail } from 'lucide-react'
import { profile, nav } from '../data'

export default function Footer() {
  return (
    <footer>
      <div className="foot-top">
        <div>
          <h3 className="grad">{profile.name}</h3>
          <p>{profile.title}</p>
          <p className="close">Thanks for visiting my portfolio. Let's build something meaningful.</p>
        </div>
        <nav aria-label="Footer">{nav.map((n) => <a key={n} href={'#' + n.toLowerCase()}>{n}</a>)}</nav>
        <div className="social">
          <a className="icon-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
          <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
          <a className="icon-btn" href={'mailto:' + profile.email} aria-label="Email"><Mail size={18} /></a>
        </div>
      </div>
      <p className="copy">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
    </footer>
  )
}
