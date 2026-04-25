import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import styles from './Navbar.module.css'

const navLinks = [
  { label: 'O nama', href: '#about' },
  { label: 'Usluge', href: '#services' },
  { label: 'Galerija', href: '#gallery' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Blog', href: '#blog' },
  { label: 'Kontakt', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <a href="#" className={styles.logo} onClick={close}>
          <span className={styles.logoScript}>Danka</span>
          <span className={styles.logoSub}>Mirković</span>
        </a>

        <nav className={`${styles.nav} ${open ? styles.navOpen : ''}`}>
          {navLinks.map(link => (
            <a key={link.href} href={link.href} className={styles.navLink} onClick={close}>
              {link.label}
            </a>
          ))}
          <a href="#contact" className="btn-primary" style={{ fontSize: '0.75rem', padding: '0.65rem 1.5rem' }} onClick={close}>
            Zakažite termin
          </a>
        </nav>

        <button
          className={styles.burger}
          onClick={() => setOpen(o => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  )
}
