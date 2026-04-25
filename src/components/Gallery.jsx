import { useState } from 'react'
import { X, ZoomIn } from 'lucide-react'
import styles from './Gallery.module.css'

const photos = [
  { id: 1, src: 'https://images.unsplash.com/photo-1512207736890-6ffed8a84e8d?w=600&q=80&auto=format&fit=crop', alt: 'Bridal makeup look', cat: 'Bridal', span: 'tall' },
  { id: 2, src: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1200&q=80&auto=format&fit=crop', alt: 'Natural glam makeup', cat: 'Natural' },
  { id: 3, src: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80&auto=format&fit=crop', alt: 'Professional makeup session', cat: 'Event' },
  { id: 4, src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80&auto=format&fit=crop', alt: 'Wedding day makeup', cat: 'Bridal', span: 'wide' },
  { id: 5, src: 'https://images.unsplash.com/photo-1520872024865-3ff2805d8bb3?w=600&q=80&auto=format&fit=crop', alt: 'Editorial photoshoot makeup', cat: 'Editorial' },
  { id: 6, src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80&auto=format&fit=crop', alt: 'Glamour makeup look', cat: 'Glam', span: 'tall' },
  { id: 7, src: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=1200&q=80&auto=format&fit=crop', alt: 'Smoky eye glam', cat: 'Glam' },
  { id: 8, src: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&q=80&auto=format&fit=crop', alt: 'Soft natural beauty', cat: 'Natural' },
  { id: 9, src: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=1200&q=80&auto=format&fit=crop', alt: 'Fashion photoshoot look', cat: 'Editorial' },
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
            href="https://www.instagram.com/danka.mirkovic"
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
