import styles from './Social.module.css'

const socials = [
  {
    name: 'Instagram',
    handle: '@dankam.makeup',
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
      'https://instagram.fcnx3-1.fna.fbcdn.net/v/t39.30808-6/467978809_18155144968327073_5847919658061063829_n.jpg?stp=dst-jpg_e35_p640x640_sh0.08_tt6&_nc_cat=100&ig_cache_key=MzM3NTc3NjUxNDE2ODYzNzk3Mg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTc5NS5zZHIuQzMifQ%3D%3D&_nc_ohc=irYLBy40YcsQ7kNvwFHxNzW&_nc_oc=AdrPEi7NbnDfr3vD95CamXkzdxQ0E3wQbVFUgdV0IXkh4OF3PQKyQigg06XZayL6dFhlutpJUbxRVi10EsRFwxG4&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fcnx3-1.fna&_nc_gid=wo7FYcYmjYMmjlrZ3ejBlw&_nc_ss=7a22e&oh=00_Af0EhvK4z6CcHnnT0YwVac483qpidqqltvztIwUhy1is_g&oe=69F277FD',
      'https://instagram.fcnx3-1.fna.fbcdn.net/v/t39.30808-6/468051913_18155144992327073_2902922338944109166_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=108&ig_cache_key=MzM3NzMxNTkxMzM2OTEyMzA2MA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTc5NS5zZHIuQzMifQ%3D%3D&_nc_ohc=LqTUfxdn2xUQ7kNvwEB3x28&_nc_oc=AdoCpeUXL_wNW1ieysPRdh_ad3TBNrw8NPTbhzvXrlmcPWgntSgJmCN6XQC1azc8IXJsHvpysVlw9kx2XfmcBRci&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fcnx3-1.fna&_nc_gid=x_kFRyPNW6BKvd8w-A8c0w&_nc_ss=7a22e&oh=00_Af0eZ31cegRveh4O-9gSu03u4id2GxOpIZ1vfaqJlv1WQA&oe=69F28094',
      'https://instagram.fcnx3-1.fna.fbcdn.net/v/t39.30808-6/468014016_18155144935327073_5578934107512206013_n.jpg?stp=dst-jpg_e35_p640x640_sh0.08_tt6&_nc_cat=103&ig_cache_key=MzM3ODYwNzY4NzQyOTM5MDU3Mg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTc5NS5zZHIuQzMifQ%3D%3D&_nc_ohc=OXvIMjFvFNIQ7kNvwE5kxXH&_nc_oc=Adp9_INqyXPxNz7tiHiOP1rNtPyjGdOLtZKqUzGSX6zyPZgzaJ36n_lOshfF15TShqeuriX7pm2K1qtG7AeKahPN&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fcnx3-1.fna&_nc_gid=x_kFRyPNW6BKvd8w-A8c0w&_nc_ss=7a22e&oh=00_Af3nTmrI1s-LJ8aEpzdhl_dxipwJvrOrv4L3bF2dTFHGeQ&oe=69F28B60',
    ],
  },
  {
    name: 'TikTok',
    handle: '@dankam.makeup',
    url: 'https://www.tiktok.com/@dankam.makeup',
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
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=200&q=70&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=200&q=70&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=200&q=70&auto=format&fit=crop',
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
            Pridruži se hiljadama ljubitelja lepote i svakodnevno pronađi inspiraciju, tutorijale i pogled iza scene.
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
