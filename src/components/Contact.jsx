import { useState } from 'react'
import { Phone, Mail, Instagram, MessageCircle, MapPin, Send, CheckCircle } from 'lucide-react'
import styles from './Contact.module.css'

const channels = [
  {
    icon: Phone,
    label: 'Phone',
    value: '+381 60 123 4567',
    href: 'tel:+38162442124',
    color: 'var(--orange)',
    bg: 'var(--orange-pale)',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Chat with me',
    href: 'https://wa.me/38162442124',
    color: '#25D366',
    bg: '#E8FBF0',
  },
  {
    icon: Instagram,
    label: 'Instagram DM',
    value: '@dankam.makeup',
    href: 'https://www.instagram.com/dankam.makeup',
    color: 'var(--plum)',
    bg: 'var(--plum-pale)',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'danka.mirkovic2@gmail.com',
    href: 'mailto:danka.mirkovic2@gmail.com',
    color: 'var(--brown-mid)',
    bg: 'var(--beige)',
  },
]

const services = ['Bridal Makeup', 'Event Makeup', 'Photoshoot Makeup', 'Glam Makeup', 'Natural Makeup', 'Makeup Lesson', 'Other']

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', date: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    setLoading(true)
    // Simulate async submit
    setTimeout(() => {
      setLoading(false)
      setSent(true)
    }, 1400)
  }

  return (
    <section id="contact" className={styles.contact} aria-label="Contact and booking">
      <div className="container">
        <div className={styles.header}>
          <span className="section-tag">Get in Touch</span>
          <h2 className="section-title">
            Let's create<br />something beautiful.
          </h2>
          <p className="section-subtitle">
            Ready to book or just have a question? Reach out through any channel -
            I typically respond within a few hours.
          </p>
        </div>

        <div className={styles.layout}>
          {/* Left: channels + map */}
          <div className={styles.info}>
            <div className={styles.channels}>
              {channels.map(({ icon: Icon, label, value, href, color, bg }) => (
                <a key={label} href={href} className={styles.channel} target="_blank" rel="noopener noreferrer">
                  <div className={styles.channelIcon} style={{ background: bg, color }}>
                    <Icon size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className={styles.channelLabel}>{label}</p>
                    <p className={styles.channelValue}>{value}</p>
                  </div>
                  <span className={styles.channelArrow}>→</span>
                </a>
              ))}
            </div>

            <div className={styles.locationCard}>
              <div className={styles.locationHeader}>
                <MapPin size={18} color="var(--orange)" strokeWidth={1.5} />
                <h3>Studio Location</h3>
              </div>
              <p>Severni Put BB, Budva, 21000, Budva</p>
              <p className={styles.locationNote}>On-location services available across Novi Sad and beyond.</p>
              <div className={styles.mapPlaceholder} aria-label="Map of Novi Sad studio location">
                <img
                  src="https://images.squarespace-cdn.com/content/v1/5db2c1c870cf53160ba6a917/e62fe82e-18f7-4fe3-9373-1d787740f043/1%2B-%2B4.jpeg"
                  alt="Novi Sad city - Zharia Mirković makeup studio location"
                  loading="lazy"
                />
                <div className={styles.mapPin}>
                  <MapPin size={22} fill="var(--orange)" color="var(--white)" />
                </div>
              </div>
            </div>

            <div className={styles.hours}>
              <h3>Working Hours</h3>
              <div className={styles.hoursGrid}>
                {[
                  ['Monday – Friday', '09:00 – 20:00'],
                  ['Saturday', '09:00 – 18:00'],
                  ['Sunday', 'By appointment'],
                ].map(([day, time]) => (
                  <div key={day} className={styles.hourRow}>
                    <span>{day}</span>
                    <span>{time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className={styles.formWrap}>
            <div className={styles.formHeader}>
              <h3>Book Your Appointment</h3>
              <p>Fill in the form and I'll get back to you within 24 hours to confirm your date.</p>
            </div>

            {sent ? (
              <div className={styles.successMsg}>
                <CheckCircle size={48} color="var(--orange)" strokeWidth={1.5} />
                <h4>Message Sent!</h4>
                <p>Thank you, {form.name}! I'll be in touch soon to confirm your appointment.</p>
                <button className="btn-outline" onClick={() => { setSent(false); setForm({ name: '', email: '', phone: '', service: '', date: '', message: '' }) }}>
                  Send Another
                </button>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <div className={styles.row}>
                  <div className={styles.field}>
                    <label htmlFor="name">Full Name *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      value={form.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="email">Email Address *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="danka.mirkovic2@gmail.com"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className={styles.row}>
                  <div className={styles.field}>
                    <label htmlFor="phone">Phone / WhatsApp</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+381 60 ..."
                      value={form.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="date">Preferred Date</label>
                    <input
                      id="date"
                      name="date"
                      type="date"
                      value={form.date}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor="service">Service *</label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={form.service}
                    onChange={handleChange}
                  >
                    <option value="">Select a service…</option>
                    {services.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div className={styles.field}>
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Tell me about your event, vision, or any questions you have…"
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>

                <button
                  type="submit"
                  className={`btn-primary ${styles.submitBtn}`}
                  disabled={loading}
                >
                  {loading ? (
                    <span className={styles.spinner} aria-hidden="true" />
                  ) : (
                    <Send size={16} />
                  )}
                  {loading ? 'Sending…' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
