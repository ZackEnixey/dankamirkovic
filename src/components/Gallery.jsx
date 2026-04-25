import { useState } from 'react'
import { X, ZoomIn } from 'lucide-react'
import styles from './Gallery.module.css'

const photos = [
  { id: 1, src: 'https://instagram.fcnx3-1.fna.fbcdn.net/v/t51.75761-15/470900630_18158268382327073_5722729822398992387_n.jpg?stp=dst-jpg_e35_p640x640_sh0.08_tt6&_nc_cat=103&ig_cache_key=MzUyOTQyMzYwMjIwMzE4NDg3OQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTc5NS5zZHIuQzMifQ%3D%3D&_nc_ohc=P96atHdWELIQ7kNvwFvCkh5&_nc_oc=Adp22K8kIxw8CeGt6AvMlL1ei2C_oXihp-0RSCkHN9GCJe7MBa5XhBbW_hOfu87HfeWweAuh4xw4si30tDHypjrC&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fcnx3-1.fna&_nc_gid=WFnTM7w1OJ05IQb2wtUjxg&_nc_ss=7a22e&oh=00_Af0uwNIXcdjYoEurKblQDOocDBAt-20MxOk57bDdY-y3Gg&oe=69F2A27A', alt: 'Bridal makeup look', cat: 'Bridal', span: 'tall' },
  { id: 2, src: 'https://instagram.fcnx3-1.fna.fbcdn.net/v/t51.75761-15/470938006_18159440659327073_5478423618154286482_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=104&ig_cache_key=MzUzNjgzMzI2MjgzNzIwMTE5OQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTc5NS5zZHIuQzMifQ%3D%3D&_nc_ohc=y4GNP0_EG9UQ7kNvwEvoRSt&_nc_oc=AdolwHIaeRP2Nk7QzQG5lYtSqrwnALxs2rsomMAIXxuVUi_xyBTi9Kclc7C3nlhGCLRoxM9xpjWG-qv88rUGtbgP&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fcnx3-1.fna&_nc_gid=WFnTM7w1OJ05IQb2wtUjxg&_nc_ss=7a22e&oh=00_Af0oEGQm-Y55cExjhLc1FDGEgbhOa3NC86R7kF0-df0tqA&oe=69F2A868', alt: 'Natural glam makeup', cat: 'Natural' },
  { id: 3, src: 'https://instagram.fcnx3-1.fna.fbcdn.net/v/t51.75761-15/472501027_18159495196327073_8260487744683086049_n.jpg?stp=dst-jpg_e35_p640x640_sh0.08_tt6&_nc_cat=102&ig_cache_key=MzUzNzIzMjAwNTIwMTgyMjg0MQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTc5NS5zZHIuQzMifQ%3D%3D&_nc_ohc=BmTtZtEoZQQQ7kNvwF2VPqn&_nc_oc=AdrqlfuDJMzGuQ7bo23u-OjAnEwnHaE_TfVrGhpDEGExYGGnusRt6X4FHxxClzAQV1CSdh-QruyCjtqzQ8TKMxML&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fcnx3-1.fna&_nc_gid=WFnTM7w1OJ05IQb2wtUjxg&_nc_ss=7a22e&oh=00_Af1iUDxdbH-45i86ZEJj5XXHwQ4HD6fQtJf7AklFpgkWfg&oe=69F29FA5', alt: 'Professional makeup session', cat: 'Event' },
  { id: 4, src: 'https://instagram.fcnx3-1.fna.fbcdn.net/v/t51.75761-15/475446762_18164730547327073_1671152955313563684_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=102&ig_cache_key=MzU3NDk1ODYzNTMzMjE0OTkzMw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTc5NS5zZHIuQzMifQ%3D%3D&_nc_ohc=CbiWhCZ0fE8Q7kNvwHGIa-G&_nc_oc=AdpghHVcQ2zON525GanelsJyPQgrwQ9h8gJT2fLXfYDV09A_ML2U55-_EOWTjElX-gnofF0fyK8xP-RDNtN_mjAs&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fcnx3-1.fna&_nc_gid=WFnTM7w1OJ05IQb2wtUjxg&_nc_ss=7a22e&oh=00_Af3bAcSDoAgXartgMoMNN5FecWVlbsfPhDoonZ37IlvcFg&oe=69F29A9F', alt: 'Wedding day makeup', cat: 'Bridal', span: 'wide' },
  { id: 5, src: 'https://instagram.fcnx3-1.fna.fbcdn.net/v/t51.75761-15/482183393_18165054043327073_5384892047877356863_n.jpg?stp=dst-jpg_e35_p640x640_sh0.08_tt6&_nc_cat=110&ig_cache_key=MzU3NzE5NTExNTAxNDMyMTMzOQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTc5Ni5zZHIuQzMifQ%3D%3D&_nc_ohc=MCHlZJH9SKsQ7kNvwEuWzNj&_nc_oc=AdpuVxme6Mjq-pjhJjbvu3NJ8nZj2iuDJ7ixOU7Lyqoj6xc8ekLyejnpZWcGIWcyoonMmcedD7P7idJkyMIrKIZF&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fcnx3-1.fna&_nc_gid=WFnTM7w1OJ05IQb2wtUjxg&_nc_ss=7a22e&oh=00_Af1RhDhVPvbNQSdmnU8GwcjLLaI7PTgRFcSHTLzxgwhm4g&oe=69F2A939', alt: 'Editorial photoshoot makeup', cat: 'Editorial' },
  { id: 6, src: 'https://instagram.fcnx3-1.fna.fbcdn.net/v/t51.75761-15/482543364_18165578428327073_421129693117115630_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=100&ig_cache_key=MzU4MDc4MTQyODc1MzkwNzQ0Nw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTc5NS5zZHIuQzMifQ%3D%3D&_nc_ohc=7MqHjEkqHNkQ7kNvwFsWIEt&_nc_oc=AdpNlScJGSbR-NT9GsCLZGv5WeU7V02_rf-xqjNF4qYcllL8PtRXrLEOIbuMiN99kYA9HuXAnEyPIVA4nYXty0vi&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fcnx3-1.fna&_nc_gid=WFnTM7w1OJ05IQb2wtUjxg&_nc_ss=7a22e&oh=00_Af0ZCh3ypBs44tlc_1LU4Dm_RO0eMAHnug6Wq-Zu-q6okQ&oe=69F28FCF', alt: 'Glamour makeup look', cat: 'Glam', span: 'tall' },
  { id: 7, src: 'https://instagram.fcnx3-1.fna.fbcdn.net/v/t51.75761-15/484141680_18166311892327073_8279778484028269594_n.jpg?stp=dst-jpg_e35_p640x640_sh0.08_tt6&_nc_cat=104&ig_cache_key=MzU4NTkxNjgyMTc0NDgwNDA5OQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTgwMC5zZHIuQzMifQ%3D%3D&_nc_ohc=tjd0Sc7FP2wQ7kNvwFbzU6E&_nc_oc=Ado8xQ5DqFUCTvBYNE8Ue-KGfVG5xu6O5JsSxKoK7AHKaLLoQYahlUPdzR2tjPUXVErN5QsMzDnN5NHMd3Tm4qnu&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fcnx3-1.fna&_nc_gid=WFnTM7w1OJ05IQb2wtUjxg&_nc_ss=7a22e&oh=00_Af0e-ZyLh3TUDCUdn-oBP7wsy2S9gVZM0_gC5hkG1Mc0yg&oe=69F2A37B', alt: 'Smoky eye glam', cat: 'Glam' },
  { id: 8, src: 'https://instagram.fcnx3-1.fna.fbcdn.net/v/t51.75761-15/463194561_18150930328327073_4537722248836617976_n.jpg?stp=dst-jpg_e35_p640x640_sh0.08_tt6&_nc_cat=109&ig_cache_key=MzQ3ODg1MDI1MTYwNjI4MDA2MA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTc5NS5zZHIuQzMifQ%3D%3D&_nc_ohc=CMGgEKOuWfYQ7kNvwFGuNnR&_nc_oc=AdpVh1Qa07L7eLPGIlimjkWqXagTye8lrMxbPrQNzt2AUZGL9I5c3ohAX_54fK3jgAkRyCt_FRSZpjE1llHqbEh-&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fcnx3-1.fna&_nc_gid=FjB9-wZMial7xfkLALTBrw&_nc_ss=7a22e&oh=00_Af3VOPyN5EFT80DbpO_znKx7EOpV6luYtdP3TYs1d_eveg&oe=69F2906A', alt: 'Soft natural beauty', cat: 'Natural' },
  { id: 9, src: 'https://instagram.fcnx3-1.fna.fbcdn.net/v/t39.30808-6/468098177_18155146774327073_2135982810515311717_n.jpg?stp=dst-jpg_e35_p640x640_sh0.08_tt6&_nc_cat=100&ig_cache_key=MzQ2MTgyNDI4Njk2MjA5OTAwNQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTc5Ni5zZHIuQzMifQ%3D%3D&_nc_ohc=BbNq6XBXS1kQ7kNvwETYdpv&_nc_oc=AdrvPyK48RHuocV-dcM0r_OyYAOMviWbDaOpG5NPjSOegnUkf-JIKxCs78QU1A4s6_vbP9wbSTkgq4NKo5oxSxlK&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fcnx3-1.fna&_nc_gid=XT5Antcw5gC4R6VO3P2TXw&_nc_ss=7a22e&oh=00_Af27as1WOBdOnIZF-7Y0M9sm_l5R9oZdb3OD_wBt3W5H6w&oe=69F2A865', alt: 'Fashion photoshoot look', cat: 'Editorial' },
]

const cats = ['All', 'Bridal', 'Glam', 'Natural', 'Event', 'Editorial']

export default function Gallery() {
  const [active, setActive] = useState('All')
  const [lightbox, setLightbox] = useState(null)

  const filtered = active === 'All' ? photos : photos.filter(p => p.cat === active)

  return (
    <section id="gallery" className={styles.gallery}>
      <div className="container">
        <div className={styles.header}>
          <span className="section-tag">Portfolio</span>
          <h2 className="section-title">
            Moments of<br /><em style={{ fontStyle: 'italic', color: 'var(--orange)' }}>pure beauty.</em>
          </h2>
        </div>

        {/* Filter tabs */}
        <div className={styles.filters} role="tablist">
          {cats.map(cat => (
            <button
              key={cat}
              role="tab"
              aria-selected={active === cat}
              className={`${styles.filterBtn} ${active === cat ? styles.filterActive : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className={styles.grid}>
          {filtered.map(photo => (
            <div
              key={photo.id}
              className={`${styles.item} ${photo.span === 'tall' ? styles.tall : ''} ${photo.span === 'wide' ? styles.wide : ''}`}
              onClick={() => setLightbox(photo)}
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <div className={styles.itemOverlay}>
                <ZoomIn size={24} color="white" />
                <span className={styles.itemCat}>{photo.cat}</span>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <a
            href="https://www.instagram.com/dankam.makeup"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            View Full Portfolio on Instagram
          </a>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className={styles.lightbox} onClick={() => setLightbox(null)}>
          <button className={styles.lightboxClose} aria-label="Close">
            <X size={24} />
          </button>
          <img
            src={lightbox.src.replace('w=600', 'w=1200')}
            alt={lightbox.alt}
            className={styles.lightboxImg}
            onClick={e => e.stopPropagation()}
          />
          <span className={styles.lightboxCat}>{lightbox.cat}</span>
        </div>
      )}
    </section>
  )
}
