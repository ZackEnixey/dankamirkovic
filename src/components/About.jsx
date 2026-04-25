import { Sparkles, Award, Heart } from 'lucide-react'
import styles from './About.module.css'

const pillars = [
  { icon: Sparkles, label: 'Artistry', desc: 'Every face tells a story. I use light, color, and texture to reveal your most radiant self.' },
  { icon: Award, label: 'Experience', desc: 'Over 8 years and 1,000+ clients - from intimate weddings to editorial fashion shoots.' },
  { icon: Heart, label: 'Confidence', desc: 'Beauty is not about covering up. It\'s about waking up the confidence that was always there.' },
]

export default function About() {
  return (
    <section id="about" className={styles.about} aria-label="About Danka">
      <div className="container">
        <div className={styles.grid}>
          {/* Image collage */}
          <div className={styles.imageCollage}>
            <div className={styles.imgMain}>
              <img
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80&auto=format&fit=crop"
                alt="Danka Mirković professional makeup artist portrait"
                loading="lazy"
              />
            </div>
            <div className={styles.imgAccent}>
              <img
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80&auto=format&fit=crop"
                alt="Makeup tools and professional brushes"
                loading="lazy"
              />
            </div>
            <div className={styles.badgeFloat} aria-hidden="true">
              <span className={styles.badgeNum}>500+</span>
              <span className={styles.badgeLabel}>Brides<br/>Transformed</span>
            </div>
          </div>

          {/* Text content */}
          <div className={styles.textCol}>
            <span className="section-tag">About Me</span>
            <h2 className="section-title">
              Beauty is a<br /><em style={{ fontStyle: 'italic', color: 'var(--orange)' }}>feeling</em>, not just<br />a look.
            </h2>

            <div className={styles.ornament}>✦ ── ✦</div>

            <p className={styles.bio}>
              I'm <strong>Danka Mirković</strong>, a certified professional makeup artist based in Novi Sad, Serbia.
              Born into a family of artists, I've spent over eight years transforming the way women see themselves -
              one brushstroke at a time.
            </p>
            <p className={styles.bio}>
              My approach blends classical European technique with a modern editorial eye.
              Whether you're walking down the aisle, stepping in front of a camera, or simply
              celebrating life - I craft looks that feel authentically, beautifully <em>you</em>.
            </p>

            <div className={styles.pillars}>
              {pillars.map(({ icon: Icon, label, desc }) => (
                <div key={label} className={styles.pillar}>
                  <div className={styles.pillarIcon}>
                    <Icon size={18} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className={styles.pillarTitle}>{label}</h3>
                    <p className={styles.pillarDesc}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.ctaRow}>
              <a href="#contact" className="btn-primary">Work with Me</a>
              <a href="#gallery" className="btn-outline">See My Work</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
