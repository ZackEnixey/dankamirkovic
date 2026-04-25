import { ArrowDown } from 'lucide-react'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero} id="home" aria-label="Hero">
      {/* Background image */}
      <div className={styles.imageBg}>
        <img
          src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1600&q=80&auto=format&fit=crop"
          alt="Professional makeup artist at work"
          className={styles.bgImg}
          loading="eager"
        />
        <div className={styles.overlay} />
      </div>

      {/* Decorative vertical text */}
      <span className={styles.verticalText} aria-hidden="true">Novi Sad · Serbia</span>

      {/* Content */}
      <div className={`container ${styles.content}`}>
        <div className={styles.textBlock}>
          <p className={`section-tag animate-fadeUp ${styles.eyebrow}`} style={{ color: 'var(--orange-light)' }}>
            ✦ Est. 2015 · Novi Sad
          </p>
          <h1 className={`${styles.headline} animate-fadeUp delay-1`}>
            <em>Danka</em><br />Mirković
          </h1>
          <p className={`${styles.subtitle} animate-fadeUp delay-2`}>
            Professional Makeup Artist
          </p>
          <div className={`${styles.dividerLine} animate-fadeUp delay-3`} />
          <p className={`${styles.tagline} animate-fadeUp delay-3`}>
            Ističemo tvoju prirodnu lepotu za tvoje<br />najnezaboravnije trenutke.
          </p>
          <div className={`${styles.actions} animate-fadeUp delay-4`}>
            <a href="#contact" className="btn-primary">
              Book Appointment
            </a>
            <a href="#gallery" className="btn-ghost" style={{ borderColor: 'rgba(255,255,255,0.3)', color: 'rgba(255,255,255,0.85)' }}>
              View Portfolio
            </a>
          </div>
        </div>

        {/* Stats bar */}
        <div className={`${styles.statsBar} animate-fadeUp delay-5`}>
          {[
            { num: '500+', label: 'Happy Brides' },
            { num: '8+', label: 'Years Experience' },
            { num: '30+', label: 'Brand Collaborations' },
            { num: '100%', label: 'Cruelty-Free' },
          ].map(stat => (
            <div key={stat.label} className={styles.stat}>
              <strong>{stat.num}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <a href="#about" className={styles.scrollCue} aria-label="Scroll to about">
        <ArrowDown size={18} />
      </a>
    </section>
  )
}
