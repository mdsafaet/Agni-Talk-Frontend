import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'

const SITE_URL = 'https://agnitalk.com'

export default function SEO({
  title,
  description,
  path,
  image,
  type = 'website',
  noindex = false,
}) {
  const { pathname } = useLocation()

  // Search queries and URL fragments are excluded.
  const canonical = new URL(
    path ?? pathname,
    `${SITE_URL}/`,
  ).href

  const imageUrl = image
    ? new URL(image, `${SITE_URL}/`).href
    : null

  return (
    <Helmet>
      <title>{title}</title>

      <meta name="description" content={description} />

      <meta
        name="robots"
        content={noindex ? 'noindex, follow' : 'index, follow'}
      />

      <link rel="canonical" href={canonical} />

      <meta property="og:site_name" content="AgniTalk" />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />

      {imageUrl && (
        <meta property="og:image" content={imageUrl} />
      )}

      <meta
        name="twitter:card"
        content={imageUrl ? 'summary_large_image' : 'summary'}
      />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />

      {imageUrl && (
        <meta name="twitter:image" content={imageUrl} />
      )}
    </Helmet>
  )
}