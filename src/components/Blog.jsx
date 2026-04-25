import { ArrowRight, Clock, Calendar } from 'lucide-react'
import styles from './Blog.module.css'

const articles = [
  {
    id: 'best-bridal-makeup-belgrade',
    slug: 'best-bridal-makeup-belgrade',
    title: 'Najbolja svadbena šminka u Novom Sadu: Sve što svaka mlada treba da zna',
    excerpt: 'Odabir pravog makeup artista za dan venčanja jedna je od najvažnijih beauty odluka koje ćeš doneti. Evo svega što treba da znaš o svadbenoj šminki u Novom Sadu, od probnog šminkanja do dugotrajnih proizvoda koji traju tokom celog dana.',
    image: 'https://instagram.fcnx3-1.fna.fbcdn.net/v/t51.82787-15/538923174_18182023069327073_5832727062227121294_n.jpg?stp=dst-jpg_e35_p640x640_sh0.08_tt6&_nc_cat=106&ig_cache_key=MzcwNjgxMTU0MjM1NDMwMzg5OQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTc5NS5zZHIuQzMifQ%3D%3D&_nc_ohc=gMaqVsEjbPAQ7kNvwE0qlwG&_nc_oc=AdpoPfkS0275AQXaf2rSju-1meFKanZwgxfRb93nF_jlGdrot-ZoNWPjm2mQrAYEOJAlzQX6VAfpV6Eg2nHhFkz8&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fcnx3-1.fna&_nc_gid=3HBwwnlYv82v4isd4ntnHA&_nc_ss=7a22e&oh=00_Af0JjaSvDmtoh7Yp5mDH7QxaeJKBoEMP-DR6aGD-lohAeA&oe=69F2ADBE',
    category: 'Bridal',
    date: 'March 12, 2026',
    readTime: '5 min read',
    featured: true,
    keywords: 'bridal makeup Novi Sad, wedding makeup artist Novi Sad, šminkanje za venčanje Beograd',
  },
  {
    id: 'professional-makeup-artist-weddings',
    slug: 'professional-makeup-artist-for-weddings',
    title: 'Zašto ti je potreban profesionalni makeup artist za venčanje',
    excerpt: 'Fotografije sa venčanja ostaju zauvek. Saznaj zašto je angažovanje profesionalnog makeup artista, a ne prijateljice sa dobrim ukusom, jedna od najpametnijih odluka koje možeš doneti za svoj poseban dan. Od dugotrajnih formula do prilagođenih tehnika, evo šta pravi profesionalac donosi na tvoj bridal beauty stol.',
    image: 'https://instagram.fcnx3-1.fna.fbcdn.net/v/t51.82787-15/539393443_18182205484327073_741098811658807616_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=108&ig_cache_key=MzcwODI2MTE5NjcwMzAwNjY2MA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkyMC5zZHIuQzMifQ%3D%3D&_nc_ohc=xRq5Gn2ocF0Q7kNvwEY53j3&_nc_oc=AdqpUQnjRnXTbYTDIu7r2qv60hsQlOdEmouRG8JcQiqUAuntLNQgYHKuAU_8fdY_WK8NAUM22QnFjow40kk0-pu_&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fcnx3-1.fna&_nc_gid=3HBwwnlYv82v4isd4ntnHA&_nc_ss=7a22e&oh=00_Af0hGiRIA5tCXAWq6Wd-lU73UKpGpHR1NKr7AeNFh8BGxw&oe=69F2B3D4',
    category: 'Tips',
    date: 'February 5, 2026',
    readTime: '6 min read',
    featured: false,
    keywords: 'professional makeup artist wedding, wedding makeup Serbia, makeup for weddings',
  },
  {
    id: 'long-lasting-glam-makeup-tips',
    slug: 'long-lasting-glam-makeup-tips',
    title: 'Dugotrajni glam makeup: Profesionalni saveti da izgledaš besprekorno cele noći',
    excerpt: 'Glam izgled treba da traje od prvog pića do poslednjeg plesa. Ove profesionalne tehnike, od slojevitog nanošenja prajmera do fiksatora za šminku, pomoći će da tvoj makeup ostane postojan tokom cele večeri. Bilo da se spremaš za gala događaj, venčanje ili noćni izlazak, evo kako da tvoj glam izgled ostane besprekorno svečan do ranih jutarnjih sati.',
    image: 'https://instagram.fcnx3-1.fna.fbcdn.net/v/t51.82787-15/540244648_18182303338327073_357854210956754869_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=101&ig_cache_key=MzcwOTAyNTYxNTM2MzIyMTg1OQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkyMC5zZHIuQzMifQ%3D%3D&_nc_ohc=6yawm1_jYCAQ7kNvwGxVgaC&_nc_oc=AdoDZjr5IBxHRdd_BwiAyUnKgcUdRs0JMTshTcKJDBjp9_GdLuExfx6pp-ByKE8uLX3aDnAf3taBUnXJB1x5F-of&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fcnx3-1.fna&_nc_gid=3HBwwnlYv82v4isd4ntnHA&_nc_ss=7a22e&oh=00_Af32ogelZabO-0-qhFwneZ9CiRKv1TxNgWI7pQD1gDftnA&oe=69F289B0',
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
            Saveti, trendovi i<br />tajne za mlade.
          </h2>
          <p className="section-subtitle">
            Stručni saveti o svadbenoj lepoti, dugotrajnom makeupu i svemu između, napisani za stvarne žene od strane profesionalnog makeup artista.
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
            <h3>Tražiš profesionalnog makeup artista u Novom Sadu?</h3>
            <p>
              Danka Mirković nudi svadbenu šminku, šminkanje za događaje i fotografisanja u Novom Sadu i širom Srbije. Sa više od 8 godina iskustva i preko 500 zadovoljnih mlada, važi za jednog od najtraženijih makeup artista u Novom Sadu. Zakaži svoje konsultacije već danas.
            </p>
          </div>
          <a href="#contact" className="btn-primary" style={{ flexShrink: 0 }}>Book a Consultation</a>
        </div>
      </div>
    </section>
  )
}
