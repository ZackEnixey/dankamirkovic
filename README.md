# Zharia Mirković - Professional Makeup Artist Website

A modern, fully responsive single-page React website for a professional makeup artist.

## Tech Stack

- **React 18** + **Vite 5**
- **CSS Modules** - scoped, zero-runtime styling
- **Lucide React** - icons
- **Google Fonts** - Cormorant Garamond + Jost
- **Vercel-ready** deployment configuration

## Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `--orange` | `#C4714A` | Primary CTA, accents |
| `--cream` | `#FAF7F2` | Page background |
| `--beige` | `#E8DDD0` | Secondary surfaces |
| `--plum` | `#7A5C8A` | Secondary accent |
| `--brown` | `#2C1E14` | Text, footer bg |

## Sections

1. **Hero** - Full-bleed image, name, CTA, stats bar
2. **About** - Bio, image collage, values pillars
3. **Services** - 6 service cards with pricing
4. **Gallery** - Filterable photo grid with lightbox
5. **Social** - Instagram + TikTok cards with preview grid
6. **Testimonials** - Carousel with mini sidebar cards
7. **Blog** - 3 SEO-optimized articles with Schema.org markup
8. **Contact** - 4 contact channels + booking form
9. **Footer** - CTA stripe, links, legal

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repo directly at [vercel.com](https://vercel.com).
The `vercel.json` handles SPA routing and asset caching automatically.

## Customization Checklist

- [ ] Replace `Zharia Mirković` with real name throughout `index.html` and components
- [ ] Update phone number in `Contact.jsx` and `Footer.jsx`
- [ ] Update email in `Contact.jsx` and `Footer.jsx`
- [ ] Update Instagram/TikTok handles in `Social.jsx` and `Footer.jsx`
- [ ] Replace placeholder images with real portfolio photos
- [ ] Connect contact form to a real backend (e.g., EmailJS, Formspree, or Resend)
- [ ] Update `vercel.json` domain when going live
- [ ] Update Schema.org JSON-LD in `index.html` with real address

## Form Integration (EmailJS)

```js
// In Contact.jsx handleSubmit, replace the setTimeout with:
import emailjs from '@emailjs/browser'

await emailjs.send(
  'YOUR_SERVICE_ID',
  'YOUR_TEMPLATE_ID',
  { from_name: form.name, from_email: form.email, ...form },
  'YOUR_PUBLIC_KEY'
)
```

## SEO Features

- Full Open Graph + Twitter Card meta tags
- Schema.org `LocalBusiness` JSON-LD structured data
- Schema.org `BlogPosting` on each article
- Semantic HTML: `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`
- Proper H1 → H2 → H3 hierarchy
- `aria-label` on all sections
- Lazy loading on all images below the fold
- Canonical URL tag
- Robots meta tag

## Performance

- Code splitting via Vite `manualChunks`
- `loading="eager"` only on hero image
- `loading="lazy"` on all other images
- CSS-only animations (no JS animation library)
- Google Fonts loaded with `preconnect` hints
- Asset cache headers set in `vercel.json`
