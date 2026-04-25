import styles from './Social.module.css'

const socials = [
  {
    name: 'Instagram',
    handle: '@danka.mirkovic',
    url: 'https://www.instagram.com/danka.mirkovic',
    followers: '24.8K',
    desc: 'Behind the scenes, before & afters, and daily beauty inspo.',
    color: 'var(--orange)',
    bgColor: 'var(--orange-pale)',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="32" height="32">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="4.5"/>
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
      </svg>
    ),
    preview: [
      'https://images.unsplash.com/photo-1512207736890-6ffed8a84e8d?w=200&q=70&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=200&q=70&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=200&q=70&auto=format&fit=crop',
    ],
  },
  {
    name: 'TikTok',
    handle: '@danka.mirkovic',
    url: 'https://www.tiktok.com/@danka.mirkovic',
    followers: '61.3K',
    desc: 'Makeup tutorials, transformations, and tips you can actually use.',
    color: '#000000',
    bgColor: '#F0F0F0',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="32" height="32">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z"/>
      </svg>
    ),
    preview: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=200&q=70&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1598300056393-4afd99d8b38a?w=200&q=70&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1631212518684-c47c6ab38de9?w=200&q=70&auto=format&fit=crop',
    ],
  },
]

export default function Social() {
  return (
    <section id="social" className={styles.social} aria-label="Social media">
      <div className="container">
        <div className={styles.header}>
          <span className="section-tag">Follow Along</span>
          <h2 className="section-title">
            Beauty that<br />keeps giving.
          </h2>
          <p className="section-subtitle">
            Join thousands of beauty lovers for daily inspiration, tutorials, and behind-the-scenes glimpses.
          </p>
        </div>

        <div className={styles.cards}>
          {socials.map(s => (
            <div key={s.name} className={styles.card} style={{ '--accent': s.color, '--accentBg': s.bgColor }}>
              <div className={styles.cardTop}>
                <div className={styles.iconWrap} style={{ background: s.bgColor, color: s.color }}>
                  {s.icon}
                </div>
                <div>
                  <h3 className={styles.platform}>{s.name}</h3>
                  <p className={styles.handle}>{s.handle}</p>
                </div>
                <div className={styles.followers}>
                  <strong>{s.followers}</strong>
                  <span>followers</span>
                </div>
              </div>

              <p className={styles.desc}>{s.desc}</p>

              <div className={styles.preview}>
                {s.preview.map((img, i) => (
                  <div key={i} className={styles.previewImg}>
                    <img src={img} alt="Social media preview" loading="lazy" />
                  </div>
                ))}
              </div>

              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.followBtn}
                style={{ background: s.color }}
              >
                Follow on {s.name}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
