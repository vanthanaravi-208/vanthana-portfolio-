import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { motion } from 'framer-motion'
import { Send, Loader2, Mail, MapPin, Phone } from 'lucide-react'
import { profile } from '../data'
import { reveal } from './Sections'

const { VITE_EMAILJS_SERVICE_ID: SERVICE, VITE_EMAILJS_TEMPLATE_ID: TEMPLATE, VITE_EMAILJS_PUBLIC_KEY: KEY } = import.meta.env
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

export default function Contact() {
  const form = useRef()
  const [status, setStatus] = useState({ type: '', text: '' })
  const [sending, setSending] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (sending) return
    const d = Object.fromEntries(new FormData(form.current))
    if (!d.user_name.trim() || !d.subject.trim() || !d.message.trim()) return setStatus({ type: 'error', text: 'Please fill in all fields.' })
    if (!emailOk(d.user_email)) return setStatus({ type: 'error', text: 'Please enter a valid email address.' })
    if (!SERVICE || !TEMPLATE || !KEY) return setStatus({ type: 'error', text: 'Contact form is not configured yet. Add your EmailJS values to the .env file.' })
    setSending(true); setStatus({ type: '', text: '' })
    try {
      await emailjs.sendForm(SERVICE, TEMPLATE, form.current, { publicKey: KEY })
      setStatus({ type: 'success', text: 'Message sent! Thank you, I will reply soon.' })
      form.current.reset()
    } catch {
      setStatus({ type: 'error', text: 'Message could not be sent. Please try again or email me directly.' })
    } finally { setSending(false) }
  }

  return (
    <section id="contact">
      <h2>Get In <span className="grad">Touch</span></h2>
      <div className="contact-grid">
        <motion.div {...reveal} className="card info">
          <h3>Let's talk</h3>
          <p>I am open to Software Developer and Java Full Stack Developer opportunities.</p>
          <a href={'mailto:' + profile.email}><Mail size={18} />{profile.email}</a>
          <a href={'tel:+91' + profile.phone}><Phone size={18} />{profile.phone}</a>
          <span><MapPin size={18} />{profile.location}</span>
        </motion.div>
        <motion.form ref={form} onSubmit={submit} noValidate className="card form" {...reveal}>
          <label>Name<input name="user_name" required autoComplete="name" /></label>
          <label>Email<input name="user_email" type="email" required autoComplete="email" /></label>
          <label>Subject<input name="subject" required /></label>
          <label>Message<textarea name="message" rows="5" required /></label>
          <button className="btn primary" disabled={sending}>{sending ? <><Loader2 size={18} className="spin" />Sending...</> : <><Send size={18} />Send Message</>}</button>
          <p role="status" className={'status ' + status.type}>{status.text}</p>
        </motion.form>
      </div>
    </section>
  )
}
