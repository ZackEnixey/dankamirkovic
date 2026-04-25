import { useState } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import styles from './Testimonials.module.css'

const reviews = [
  {
    id: 1,
    name: 'Milena Jovanović',
    role: 'Bride, September 2024',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&q=80&auto=format&fit=crop&face',
    text: 'Zharia made me feel like the most beautiful version of myself on my wedding day. She listened to exactly what I wanted and delivered something even more stunning than I imagined. My makeup lasted 14 hours and looked flawless in every photo.',
    rating: 5,
    look: 'Bridal Makeup',
  },
  {
    id: 2,
    name: 'Tamara Đorđević',
    role: 'Model & Content Creator',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=120&q=80&auto=format&fit=crop&face',
    text: "I've worked with many makeup artists for photoshoots, but Zharia is on another level. She understands camera angles, lighting, and how makeup translates on screen. Every time we collaborate, the results are extraordinary.",
    rating: 5,
    look: 'Editorial / Photoshoot',
  },
  {
    id: 3,
    name: 'Noah Miller',
    role: 'Corporate Event, 2024',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&q=80&auto=format&fit=crop&face',
    text: "I booked Zharia for a gala dinner and she created the most elegant glam look I have ever worn. Professional, punctual, and genuinely talented. I've already referred three of my colleagues to her.",
    rating: 5,
    look: 'Event / Glam',
  },
  {
    id: 4,
    name: 'Jelena Marković',
    role: 'Bride, June 2024',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&q=80&auto=format&fit=crop&face',
    text: 'From the trial to the wedding day, Zharia was calm, professional, and so kind. She has an incredible eye for what suits each individual face. My bridesmaids all looked absolutely beautiful too.',
    rating: 5,
    look: 'Bridal Makeup',
  },
  {
    id: 5,
    name: 'Sara Nikolić',
    role: 'Makeup Lesson Client',
    avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=120&q=80&auto=format&fit=crop&face',
    text: 'I took a one-on-one lesson with Zharia and it completely transformed how I do my everyday makeup. She is a natural teacher - patient, encouraging, and incredibly knowledgeable. Worth every dinar.',
    rating: 5,
    look: 'Makeup Lesson',
  },
]

function Stars({ count }) {
  return (
    <div className={styles.stars} aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} fill="var(--orange)" color="var(--orange)" />
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const total = reviews.length

  const prev = () => setCurrent(c => (c - 1 + total) % total)
  const next = () => setCurrent(c => (c + 1) % total)

  const review = reviews[current]

  return (
    <section id="testimonials" className={styles.section} aria-label="Client testimonials">
      <div className="container">
        <div className={styles.header}>
          <span className="section-tag">Testimonials</span>
          <h2 className="section-title">
            Words from<br />happy clients.
          </h2>
        </div>

        <div className={styles.layout}>
          {/* Big feature review */}
          <div className={styles.featured}>
            <div className={styles.quoteIcon} aria-hidden="true">"</div>
            <Stars count={review.rating} />
            <blockquote className={styles.quote}>
              {review.text}
            </blockquote>
            <div className={styles.reviewer}>
              <img src={review.avatar} alt={review.name} className={styles.avatar} loading="lazy" />
              <div>
                <p className={styles.name}>{review.name}</p>
                <p className={styles.role}>{review.role}</p>
                <span className={styles.look}>{review.look}</span>
              </div>
            </div>

            {/* Nav */}
            <div className={styles.nav}>
              <button onClick={prev} className={styles.navBtn} aria-label="Previous review">
                <ChevronLeft size={20} />
              </button>
              <div className={styles.dots}>
                {reviews.map((_, i) => (
                  <button
                    key={i}
                    className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
                    onClick={() => setCurrent(i)}
                    aria-label={`Review ${i + 1}`}
                  />
                ))}
              </div>
              <button onClick={next} className={styles.navBtn} aria-label="Next review">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* Stack of mini cards */}
          <div className={styles.miniStack}>
            <div className={styles.ratingBadge}>
              <span className={styles.ratingNum}>5.0</span>
              <Stars count={5} />
              <span className={styles.ratingLabel}>Average Rating</span>
              <div className={styles.ratingDivider} />
              <span className={styles.ratingCount}>200+ verified reviews</span>
            </div>

            {reviews.filter((_, i) => i !== current).slice(0, 3).map(r => (
              <div key={r.id} className={styles.miniCard} onClick={() => setCurrent(reviews.indexOf(r))}>
                <img src={r.avatar} alt={r.name} className={styles.miniAvatar} loading="lazy" />
                <div className={styles.miniContent}>
                  <Stars count={r.rating} />
                  <p className={styles.miniName}>{r.name}</p>
                  <p className={styles.miniText}>{r.text.slice(0, 80)}…</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
