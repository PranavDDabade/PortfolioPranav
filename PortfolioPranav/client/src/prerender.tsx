import { renderToString } from 'react-dom/server'
import App from './App'
import { projects } from './content/projects'
import { SITE_URL, profile } from './content/site'
import { HERO_SIZES } from './lib/hero'

type Page = { path: string; file: string; title: string; description: string; image?: string; listed: boolean }

const pages: Page[] = [
  {
    path: '/',
    file: 'index.html',
    title: `${profile.name}, full stack developer in India`,
    description:
      'Full stack developer in Sangli, India, building web apps with React, Node.js and MongoDB. Open to internships, junior roles and small business projects.',
    listed: true,
  },
  ...projects.map((project) => ({
    path: `/work/${project.slug}`,
    file: `work/${project.slug}.html`,
    title: `${project.name}: ${project.kind} | ${profile.name}`,
    description: project.summary,
    listed: true,
  })),
  {
    path: '/404',
    file: '404.html',
    title: `Page not found | ${profile.name}`,
    description: 'This page doesn’t exist.',
    listed: false,
  },
  { path: '/admin', file: 'admin.html', title: `Admin | ${profile.name}`, description: '', listed: false },
]

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function head({ path, title, description, listed }: Page) {
  const tags = [`<title>${escape(title)}</title>`]
  if (description) tags.push(`<meta name="description" content="${escape(description)}" />`)
  if (!listed) return [...tags, '<meta name="robots" content="noindex" />'].join('\n    ')

  const url = `${SITE_URL}${path}`
  tags.push(
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${profile.name}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE_URL}/preview.jpg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${profile.name}, full stack developer" />`,
    `<meta name="twitter:card" content="summary_large_image" />`
  )
  if (path === '/') {
    const person = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: profile.name,
      jobTitle: profile.role,
      url: SITE_URL,
      email: `mailto:${profile.email}`,
      address: { '@type': 'PostalAddress', addressLocality: 'Sangli', addressCountry: 'IN' },
      sameAs: [profile.github, profile.linkedin],
    }
    tags.push(
      `<link rel="preload" as="image" imagesrcset="/work/ordrika-480.webp 480w, /work/ordrika-800.webp 800w, /work/ordrika-1200.webp 1200w, /work/ordrika.webp 1600w" imagesizes="${HERO_SIZES}" fetchpriority="high" />`,
      `<script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>`
    )
  }
  return tags.join('\n    ')
}

export function render() {
  const files = pages.map((page) => ({
    file: page.file,
    head: head(page),
    // The admin page needs the browser, so its HTML stays empty.
    body: page.path === '/admin' ? '' : renderToString(<App path={page.path} />),
  }))
  const urls = pages.filter((page) => page.listed).map((page) => `  <url><loc>${SITE_URL}${page.path}</loc></url>`)
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
  return { files, sitemap }
}
