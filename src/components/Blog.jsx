import { ArrowRight, Clock, Calendar } from 'lucide-react'
import styles from './Blog.module.css'

const articles = [
  {
    id: 'best-bridal-makeup-belgrade',
    slug: 'best-bridal-makeup-belgrade',
    title: 'Best Bridal Makeup in Novi Sad: What Every Bride Should Know',
    excerpt: 'Choosing the right makeup artist for your wedding day is one of the most important beauty decisions you will make. Here is everything you need to know about bridal makeup in Novi Sad - from trial sessions to long-wear formulas that last the entire day.',
    image: 'https://images.unsplash.com/photo-1607748862156-7c548e7e98f4?w=700&q=80&auto=format&fit=crop',
    category: 'Bridal',
    date: 'March 12, 2026',
    readTime: '5 min read',
    featured: true,
    keywords: 'bridal makeup Novi Sad, wedding makeup artist Novi Sad, šminkanje za venčanje Beograd',
  },
  {
    id: 'professional-makeup-artist-weddings',
    slug: 'professional-makeup-artist-for-weddings',
    title: 'Why You Need a Professional Makeup Artist for Your Wedding',
    excerpt: 'Your wedding photos last forever. Discover why hiring a professional makeup artist - not a friend with good taste - is the smartest investment you can make for your wedding day beauty.',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=700&q=80&auto=format&fit=crop',
    category: 'Tips',
    date: 'February 5, 2026',
    readTime: '6 min read',
    featured: false,
    keywords: 'professional makeup artist wedding, wedding makeup Serbia, makeup for weddings',
  },
  {
    id: 'long-lasting-glam-makeup-tips',
    slug: 'long-lasting-glam-makeup-tips',
    title: 'Long-Lasting Glam Makeup: Pro Tips to Stay Flawless All Night',
    excerpt: 'A glam look should last from the aperitivo to the last dance. These professional techniques - from primer layering to setting sprays - will keep your makeup locked in place through any event.',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=1200&q=80&auto=format&fit=crop',
    category: 'Tips & Tricks',
    date: 'January 20, 2026',
    readTime: '4 min read',
    featured: false,
    keywords: 'long lasting makeup tips, glam makeup tips, how to make makeup last all night',
  },
]

export default function Blog() {
  const [featured, ...rest] = articles

  return (
    <section id="blog" className={styles.blog} aria-label="Beauty blog and articles">
      <div className="container">
        <div className={styles.header}>
          <span className="section-tag">Beauty Journal</span>
          <h2 className="section-title">
            Tips, trends &<br />bridal secrets.
          </h2>
          <p className="section-subtitle">
            Expert advice on bridal beauty, long-wear techniques, and everything in between -
            written for real women by a working makeup artist.
          </p>
        </div>

        <div className={styles.grid}>
          {/* Featured article */}
          <article className={styles.featured} itemScope itemType="https://schema.org/BlogPosting">
            <meta itemProp="keywords" content={featured.keywords} />
            <div className={styles.featuredImg}>
              <img
                src={featured.image}
                alt={featured.title}
                loading="lazy"
                itemProp="image"
              />
              <span className={styles.cat}>{featured.category}</span>
            </div>
            <div className={styles.featuredBody}>
              <div className={styles.meta}>
                <span className={styles.metaItem}>
                  <Calendar size={12} />
                  <time dateTime="2026-03-12" itemProp="datePublished">{featured.date}</time>
                </span>
                <span className={styles.metaItem}>
                  <Clock size={12} />
                  {featured.readTime}
                </span>
              </div>
              <h3 className={styles.featuredTitle} itemProp="headline">{featured.title}</h3>
              <p className={styles.excerpt} itemProp="description">{featured.excerpt}</p>
              <a href={`/blog/${featured.slug}`} className={styles.readMore}>
                Read Article <ArrowRight size={16} />
              </a>
            </div>
          </article>

          {/* Side articles */}
          <div className={styles.sideCol}>
            {rest.map(article => (
              <article
                key={article.id}
                className={styles.card}
                itemScope
                itemType="https://schema.org/BlogPosting"
              >
                <meta itemProp="keywords" content={article.keywords} />
                <div className={styles.cardImg}>
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                    itemProp="image"
                  />
                  <span className={styles.cat}>{article.category}</span>
                </div>
                <div className={styles.cardBody}>
                  <div className={styles.meta}>
                    <span className={styles.metaItem}>
                      <Calendar size={11} />
                      <time itemProp="datePublished">{article.date}</time>
                    </span>
                    <span className={styles.metaItem}>
                      <Clock size={11} />
                      {article.readTime}
                    </span>
                  </div>
                  <h3 className={styles.cardTitle} itemProp="headline">{article.title}</h3>
                  <p className={styles.cardExcerpt} itemProp="description">{article.excerpt}</p>
                  <a href={`/blog/${article.slug}`} className={styles.readMore}>
                    Read Article <ArrowRight size={14} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* SEO keyword blurb */}
        <div className={styles.seoBanner}>
          <div className={styles.seoText}>
            <h3>Looking for a professional makeup artist in Novi Sad?</h3>
            <p>
              Zharia Mirković offers bridal makeup, event makeup, and photoshoot services across Novi Sad and Serbia.
              With over 8 years of experience and 500+ satisfied brides, she is one of Novi Sad's most sought-after
              makeup artists. Book your consultation today.
            </p>
          </div>
          <a href="#contact" className="btn-primary" style={{ flexShrink: 0 }}>Book a Consultation</a>
        </div>
      </div>
    </section>
  )
}
