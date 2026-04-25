import { Instagram, Heart } from 'lucide-react'
import styles from './Footer.module.css'

const navLinks = [
  { label: 'O nama', href: '#about' },
  { label: 'Usluge', href: '#services' },
  { label: 'Galerija', href: '#gallery' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Blog', href: '#blog' },
  { label: 'Kontakt', href: '#contact' },
]

const serviceLinks = [
  'Bridal Makeup',
  'Event Makeup',
  'Photoshoot Makeup',
  'Glam Makeup',
  'Natural Makeup',
  'Makeup Lessons',
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      {/* CTA stripe */}
      <div className={styles.ctaStripe}>
        <div className="container">
          <div className={styles.stripeInner}>
            <div>
              <h3>Ready to book your appointment?</h3>
              <p>Limited spots available - especially for 2026 brides.</p>
            </div>
            <div className={styles.stripeActions}>
              <a href="#contact" className="btn-primary">Zakaži termin</a>
              <a
                href="https://wa.me/38162442124"
                className="btn-ghost"
                target="_blank"
                rel="noopener noreferrer"
                style={{ borderColor: 'rgba(255,255,255,0.25)', color: 'rgba(255,255,255,0.8)' }}
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className={styles.main}>
        <div className="container">
          <div className={styles.grid}>
            {/* Brand col */}
            <div className={styles.brand}>
              <div className={styles.logo}>
                <span className={styles.logoScript}>Danka</span>
                <span className={styles.logoSub}>Mirković · Makeup Artist</span>
              </div>
              <p className={styles.tagline}>
                Stvaramo bezvremensku lepotu za tvoje najnezaboravnije trenutke. -
                Novi Sad, Beograd, Apatin, Budva.
              </p>
              <div className={styles.socials}>
                <a
                  href="https://www.instagram.com/danka.mirkovic"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label="Instagram"
                >
                  <Instagram size={18} strokeWidth={1.5} />
                </a>
                <a
                  href="https://www.tiktok.com/@danka.mirkovic"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label="TikTok"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h4 className={styles.colTitle}>Navigation</h4>
              <ul className={styles.linkList}>
                {navLinks.map(l => (
                  <li key={l.href}>
                    <a href={l.href} className={styles.link}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className={styles.colTitle}>Services</h4>
              <ul className={styles.linkList}>
                {serviceLinks.map(s => (
                  <li key={s}>
                    <a href="#services" className={styles.link}>{s}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className={styles.colTitle}>Contact</h4>
              <ul className={styles.contactList}>
                <li>
                  <span className={styles.contactLabel}>Phone</span>
                  <a href="tel:+38162442124" className={styles.link}>+381 60 123 4567</a>
                </li>
                <li>
                  <span className={styles.contactLabel}>Email</span>
                  <a href="mailto:danka.mirkovic2@gmail.com" className={styles.link}>danka.mirkovic2@gmail.com</a>
                </li>
                <li>
                  <span className={styles.contactLabel}>Location</span>
                  <span className={styles.contactText}>Vojvode Bojovića 12,<br />Novi Sad, Serbia</span>
                </li>
                <li>
                  <span className={styles.contactLabel}>Hours</span>
                  <span className={styles.contactText}>Mon–Fri 9–20h<br />Sat 9–18h</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className={styles.bar}>
        <div className="container">
          <div className={styles.barInner}>
            <p>© {new Date().getFullYear()} Danka Mirković. All rights reserved.</p>
            <p className={styles.credit}>
              Made with <Heart size={12} fill="var(--orange)" color="var(--orange)" /> in Novi Sad
            </p>
            <div className={styles.legal}>
              <a href="/privacy" className={styles.legalLink}>Privacy Policy</a>
              <span aria-hidden="true">·</span>
              <a href="/terms" className={styles.legalLink}>Terms</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
