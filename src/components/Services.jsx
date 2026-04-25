import styles from './Services.module.css'

const services = [
  {
    id: 'bridal',
    title: 'Bridal Makeup',
    description: 'Your wedding day deserves perfection. Long-wearing, photography-tested looks that feel as stunning at midnight as they did at noon.',
    image: 'https://images.unsplash.com/photo-1607748862156-7c548e7e98f4?w=600&q=80&auto=format&fit=crop',
    price: 'from €150',
    duration: '2–3 hours',
    tag: 'Most Popular',
    tagColor: 'var(--orange)',
  },
  {
    id: 'event',
    title: 'Event Makeup',
    description: 'Galas, parties, red-carpet moments. I create statement looks that photograph beautifully and last all night long.',
    image: 'https://images.unsplash.com/photo-1560419015-7c427e8ae5ba?w=600&q=80&auto=format&fit=crop',
    price: 'from €80',
    duration: '1–1.5 hours',
    tag: null,
  },
  {
    id: 'photoshoot',
    title: 'Photoshoot Makeup',
    description: 'Editorial, commercial, or personal branding - makeup crafted specifically for the camera lens and studio lighting.',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&q=80&auto=format&fit=crop',
    price: 'from €100',
    duration: '1.5–2 hours',
    tag: 'Editorial',
    tagColor: 'var(--plum)',
  },
  {
    id: 'glam',
    title: 'Glam Makeup',
    description: 'Bold, dramatic, unforgettable. Full glam with sculpted contour, smoky eyes, and lips that command every room.',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&q=80&auto=format&fit=crop',
    price: 'from €90',
    duration: '1.5 hours',
    tag: null,
  },
  {
    id: 'natural',
    title: 'Natural Makeup',
    description: 'Your skin, but better. Effortless, dewy, breathable looks that celebrate your natural beauty without masking it.',
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&q=80&auto=format&fit=crop',
    price: 'from €65',
    duration: '45–60 mins',
    tag: null,
  },
  {
    id: 'lesson',
    title: 'Makeup Lesson',
    description: 'Learn professional techniques tailored to your face, skin tone, and lifestyle. Leave confident to recreate your own looks.',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80&auto=format&fit=crop',
    price: 'from €70',
    duration: '90 mins',
    tag: 'NEW',
    tagColor: 'var(--plum)',
  },
]

export default function Services() {
  return (
    <section id="services" className={styles.services}>
      <div className="container">
        <div className={styles.header}>
          <span className="section-tag">Services</span>
          <h2 className="section-title">
            Every occasion,<br />a masterpiece.
          </h2>
          <p className="section-subtitle">
            From ethereal bridal looks to bold editorial glam - each service is a bespoke experience
            crafted entirely around <em>you</em>.
          </p>
        </div>

        <div className={styles.grid}>
          {services.map(svc => (
            <article key={svc.id} className={styles.card}>
              <div className={styles.cardImg}>
                <img src={svc.image} alt={`${svc.title} by Zharia Mirković`} loading="lazy" />
                {svc.tag && (
                  <span className={styles.cardTag} style={{ background: svc.tagColor }}>
                    {svc.tag}
                  </span>
                )}
              </div>
              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{svc.title}</h3>
                <p className={styles.cardDesc}>{svc.description}</p>
                <div className={styles.cardMeta}>
                  <span className={styles.price}>{svc.price}</span>
                  <span className={styles.duration}>⏱ {svc.duration}</span>
                </div>
                <a href="#contact" className={styles.cardCta}>
                  Book This Service →
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.note}>
          <p>All prices include professional consultation and customized product selection. Travel fee may apply for on-location bookings.</p>
          <a href="#contact" className="btn-primary">View Full Pricing</a>
        </div>
      </div>
    </section>
  )
}
