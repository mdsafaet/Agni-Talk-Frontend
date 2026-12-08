import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { IconArrowRight } from '../icons/Icons'
import { bn, display } from '../../utils/lang'
import api from '../../services/api'

const CATEGORIES = [
  { id: 'all', en: 'All', bn: 'সব' },
  { id: 'tips', en: 'Tips & Guides', bn: 'টিপস ও গাইড' },
  { id: 'news', en: 'Product News', bn: 'পণ্য সংবাদ' },
  { id: 'safety', en: 'Security', bn: 'নিরাপত্তা' },
]

// Presentation metadata for the original articles; no static article content.
const ORIGINAL_META = {
  'byte-saver': { category: 'tips', kind: 'phone' },
  'bkash-topup': { category: 'tips', kind: 'icon' },
  'nid-verification': { category: 'safety', kind: 'phone' },
  'group-video': { category: 'news', kind: 'phone' },
  'international-rates': { category: 'tips', kind: 'phone' },
  'privacy': { category: 'safety', kind: 'phone' },
}

function normalizePost(row) {
  const meta = ORIGINAL_META[row.slug]
  const content = String(row.content ?? '')
  const body = content.split(/\r?\n/).map(p => p.trim()).filter(Boolean)
  const article = {
    title: String(row.title ?? ''),
    excerpt: String(row.excerpt ?? ''),
    body,
  }
  return {
    id: row.id,
    slug: row.slug,
    category: meta?.category ?? 'general',
   cover: {
  src: row.cover_image_url || row.cover_image || '',
  kind: meta?.kind ?? 'photo',
  alt: article.title,
},
    date: row.created_at,
    readMin: content.trim() ? Math.max(1, Math.ceil(content.trim().split(/\s+/).length / 200)) : null,
    en: article,
    bn: article,
  }
}

const CATEGORY_THEME = {
  general: { accent: '#0088D0', ink: '#005B8C', bg: '#EAF6FC' },
  tips: { accent: '#0088D0', ink: '#005B8C', bg: '#EAF6FC' },
  news: { accent: '#F58220', ink: '#984708', bg: '#FFF3E8' },
  safety: { accent: '#E00010', ink: '#A81020', bg: '#FFF0F1' },
}

function Cover({ cover, tall, category }) {
  const isIcon = cover.kind === 'icon'
  const isPhoto = cover.kind === 'photo'
  return (
    <div
      style={{ backgroundColor: CATEGORY_THEME[category]?.bg || '#EDF7FC' }}
      className={`flex justify-center overflow-hidden ${
        isIcon || isPhoto ? 'items-center' : 'items-start pt-5'
      } ${tall ? 'min-h-[240px] lg:min-h-full' : 'h-44'}`}
    >
      {cover.src && <img
        src={cover.src}
        alt={cover.alt}
        loading="lazy"
        draggable={false}
        className={
          isIcon
            ? 'h-24 w-auto'
            : isPhoto ? 'h-full max-h-[320px] w-full object-contain'
            : `w-36 rounded-t-[18px] shadow-[0_8px_24px_rgba(0,51,102,0.12)] ${
                tall ? 'lg:w-44' : ''
              }`
        }
      />}
    </div>
  )
}

function formatDate(iso, lang) {
  if (!iso || Number.isNaN(Date.parse(iso))) return '—'
  return new Date(iso).toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function PostMeta({ post, lang }) {
  return (
    <div
      className={`flex items-center gap-2 font-agni-body text-xs text-slate-700 ${bn(lang)}`}
    >
      <span>{formatDate(post.date, lang)}</span>
      {post.readMin != null && <><span>·</span>
      <span>
        {post.readMin} {lang === 'bn' ? 'মিনিট পড়া' : 'min read'}
      </span></>}
    </div>
  )
}

export default function Blog({ lang = 'en' }) {
  const [category, setCategory] = useState('all')
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [retry, setRetry] = useState(0)
  const [page, setPage] = useState(1)
  const [lastPage, setLastPage] = useState(1)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError(false)
    api.get('/blogs', { signal: controller.signal, params: { page } }).then(response => {
      if (!controller.signal.aborted) setLastPage(response.data?.last_page || 1)
      const rows = response.data?.data
      if (!Array.isArray(rows)) throw new Error('Invalid blog response')
      if (!controller.signal.aborted) setPosts(rows.filter(row => row.is_published !== false && row.is_published !== 0 && row.is_published !== '0').map(normalizePost))
    }).catch(() => {
      if (!controller.signal.aborted) setError(true)
    }).finally(() => {
      if (!controller.signal.aborted) setLoading(false)
    })
    return () => controller.abort()
  }, [retry, page])

  const isBangla = lang === 'bn'
  const visible = (loading || error ? [] : posts).filter(
    (p) => category === 'all' || p.category === category,
  )
  const [featured, ...rest] = visible

  const label = (id) => {
    const c = CATEGORIES.find((x) => x.id === id)
    return c ? (isBangla ? c.bn : c.en) : (isBangla ? 'ব্লগ' : 'Blog')
  }

  return (
    <section
      id="blog"
      lang={lang}
      className="
        agnitalk-ui relative overflow-hidden
        border-b border-slate-200/70
        bg-[#F8FBFD]
        py-8! sm:py-10! lg:py-12!
      "
    >

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto mb-6 max-w-2xl text-center sm:mb-8">
          <div className="mb-3 flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="flex h-1 gap-0.5">
              <span className="w-5 rounded-full bg-[#0088D0]" />
              <span className="w-2 rounded-full bg-[#E00010]" />
              <span className="w-2 rounded-full bg-[#F58220]" />
              <span className="w-2 rounded-full bg-[#F8E800]" />
            </span>
            <span className={`text-[13px] font-bold tracking-wide text-[#006DA8] ${bn(lang)}`}>
              {isBangla ? 'ব্লগ' : 'The AgniTalk Blog'}
            </span>
          </div>

          <h2
            className={`mb-2.5 text-[clamp(28px,4vw,40px)] font-bold [font-synthesis:weight] leading-tight text-[#003366] ${bn(lang)}`}
            style={display(lang)}
          >
            {isBangla
              ? 'টিপস, গাইড ও সর্বশেষ খবর'
              : 'Tips, Guides & Latest News'}
          </h2>

          <p
            className={`mx-auto max-w-xl text-[15px] sm:text-base text-slate-700 ${bn(lang)}`}
          >
            {isBangla
              ? 'কম খরচে কল করা, নিরাপদ থাকা এবং AgniTalk-এর নতুন ফিচার সম্পর্কে জানুন।'
              : 'Learn how to call for less, stay secure, and get the most out of AgniTalk.'}
          </p>
        </div>

        {/* Category filter */}
        <div className="mb-6 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((c) => {
            const active = category === c.id
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(c.id)}
                className={`
                  rounded-xl px-4 py-2 text-sm
                  font-bold [font-synthesis:weight]
                  transition-[background-color,color,border-color,box-shadow]
                  duration-200 cursor-pointer
                  focus-visible:outline-2
                  focus-visible:outline-offset-2
                  focus-visible:outline-[#006DA8]
                  ${bn(lang)}
                  ${
                    active
                      ? 'border border-[#003366] bg-[#003366] text-white shadow-xs'
                      : 'border border-slate-200/90 bg-white text-slate-700 hover:border-[#006DA8]/35 hover:bg-[#EDF7FC] hover:text-[#006DA8]'
                  }
                `}
              >
                {isBangla ? c.bn : c.en}
              </button>
            )
          })}
        </div>

        {!loading && !error && lastPage > 1 && <p className="mb-4 text-center text-sm text-slate-600">{isBangla ? 'বিভাগ ফিল্টার বর্তমান পৃষ্ঠার পোস্টে প্রযোজ্য।' : 'Category filters apply to posts on this page.'}</p>}
        {/* Featured post */}
        {featured && (
          <div
            className="mb-7 "
          >
            <Link
              to={`/blog/${encodeURIComponent(featured.slug)}`}
              className="
                group relative block w-full overflow-hidden
                rounded-xl border border-slate-200/90
                bg-white text-left font-agni-body
                shadow-[0_6px_22px_-8px_rgba(0,51,102,0.08)]
                transition-[transform,border-color,box-shadow,background-color]
                duration-200 ease-out cursor-pointer
                hover:border-[#006DA8]/45 hover:bg-[#EDF7FC]/45
                hover:shadow-[0_16px_32px_-12px_rgba(0,82,204,0.16)]
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#006DA8]
                motion-safe:hover:-translate-y-1
                motion-reduce:transition-none
                lg:grid lg:grid-cols-2
              "
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 z-10 h-1"
                style={{ backgroundColor: CATEGORY_THEME[featured.category].accent }}
              />

              <Cover category={featured.category} cover={featured.cover} tall />

              <div className="flex flex-col justify-center p-5 font-agni-body sm:p-7">
                <div className="mb-3 flex items-center gap-2">
                  <span
                    style={{ backgroundColor: CATEGORY_THEME[featured.category].bg, color: CATEGORY_THEME[featured.category].ink }}
                    className={`
                      inline-flex rounded-full bg-[#EDF7FC] px-3 py-1
                      font-agni-body text-xs font-bold [font-synthesis:weight] text-[#006DA8]
                      ${bn(lang)}
                    `}
                  >
                    {label(featured.category)}
                  </span>

                  <span className="rounded-full bg-[#FFFBE2] px-2.5 py-0.5 font-agni-body text-xs font-bold [font-synthesis:weight] text-[#756500]">
                    {isBangla ? 'ফিচার্ড' : 'Featured'}
                  </span>
                </div>

                <h3
                  className={`mb-2.5 font-agni-body text-[clamp(20px,2.8vw,28px)] font-bold [font-synthesis:weight] tracking-[0.01em] leading-snug text-[#003366] group-hover:text-[#006DA8] transition-colors ${bn(lang)}`}
                >
                  {isBangla ? featured.bn.title : featured.en.title}
                </h3>

                <p
                  className={`mb-5 font-agni-body text-[15px] sm:text-base leading-relaxed text-slate-700 ${bn(lang)}`}
                >
                  {isBangla ? featured.bn.excerpt : featured.en.excerpt}
                </p>

                <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-3.5">
                  <PostMeta post={featured} lang={lang} />

                  <span
                    className={`
                      inline-flex items-center gap-1.5 font-agni-body text-sm
                      font-bold [font-synthesis:weight] text-[#006DA8]
                      ${bn(lang)}
                    `}
                  >
                    {isBangla ? 'পড়ুন' : 'Read article'}
                    <IconArrowRight />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        )}

        {/* 3-Column Post Grid */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <div
              key={p.id}
              className="h-full "
            >
              <Link
              to={`/blog/${encodeURIComponent(p.slug)}`}
                className="
                  group relative flex h-full w-full flex-col overflow-hidden
                  rounded-xl border border-slate-200/90
                  bg-white text-left font-agni-body
                  shadow-[0_4px_16px_-4px_rgba(0,51,102,0.06)]
                  transition-[transform,border-color,box-shadow,background-color]
                  duration-200 ease-out cursor-pointer
                  hover:border-[#006DA8]/45 hover:bg-[#EDF7FC]/45
                  hover:shadow-[0_14px_28px_-10px_rgba(0,82,204,0.14)]
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#006DA8]
                  motion-safe:hover:-translate-y-1
                  motion-reduce:transition-none
                "
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-10 h-1"
                  style={{ backgroundColor: CATEGORY_THEME[p.category].accent }}
                />

                <div className="w-full">
                  <Cover category={p.category} cover={p.cover} />
                </div>

                <div className="flex flex-1 flex-col p-4 font-agni-body sm:p-5">
                  <span
                    style={{ backgroundColor: CATEGORY_THEME[p.category].bg, color: CATEGORY_THEME[p.category].ink }}
                    className={`
                      mb-2.5 inline-flex self-start rounded-full
                      bg-[#EDF7FC] px-2.5 py-0.5 font-agni-body text-xs
                      font-bold [font-synthesis:weight] text-[#006DA8]
                      ${bn(lang)}
                    `}
                  >
                    {label(p.category)}
                  </span>

                  <h3
                    className={`mb-2 font-agni-body text-[18px] sm:text-[19px] font-bold [font-synthesis:weight] tracking-[0.01em] leading-snug text-[#003366] group-hover:text-[#006DA8] transition-colors ${bn(lang)}`}
                  >
                    {isBangla ? p.bn.title : p.en.title}
                  </h3>

                  <p
                    className={`mb-4 font-agni-body text-[15px] leading-relaxed text-slate-700 ${bn(lang)}`}
                  >
                    {isBangla ? p.bn.excerpt : p.en.excerpt}
                  </p>

                  <div className="mt-auto flex w-full items-center justify-between gap-2 border-t border-slate-100 pt-3">
                    <PostMeta post={p} lang={lang} />

                    <span
                      className={`
                        inline-flex items-center gap-1 font-agni-body text-xs
                        font-bold [font-synthesis:weight] text-[#B6530A]
                        ${bn(lang)}
                      `}
                    >
                      {isBangla ? 'পড়ুন' : 'Read'}
                      <IconArrowRight />
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>

        {!loading && !error && lastPage > 1 && (
          <nav aria-label="Blog pages" className="mt-6 flex items-center justify-center gap-4">
            <button type="button" disabled={page === 1} onClick={() => { setPage(p => p - 1); setCategory('all') }} className="rounded-lg border px-4 py-2 disabled:opacity-40">{isBangla ? 'আগের' : 'Previous'}</button>
            <span>{page} / {lastPage}</span>
            <button type="button" disabled={page >= lastPage} onClick={() => { setPage(p => p + 1); setCategory('all') }} className="rounded-lg border px-4 py-2 disabled:opacity-40">{isBangla ? 'পরের' : 'Next'}</button>
          </nav>
        )}
        {loading && <div role="status" className="rounded-xl border border-slate-200 bg-white py-10 text-center text-slate-700">{isBangla ? 'লোড হচ্ছে…' : 'Loading blogs…'}</div>}
        {!loading && error && <div role="alert" className="rounded-xl border border-slate-200 bg-white py-10 text-center text-slate-700">{isBangla ? 'ব্লগ লোড করা যায়নি।' : 'Could not load blogs.'} <button type="button" className="ml-2 font-bold text-[#006DA8]" onClick={() => setRetry(n => n + 1)}>{isBangla ? 'আবার চেষ্টা করুন' : 'Try again'}</button></div>}
        {!loading && !error && visible.length === 0 && (
          <div
            role="status"
            className={`
              rounded-xl border border-slate-200/90 bg-white
              py-10 text-center text-sm text-slate-700
              ${bn(lang)}
            `}
          >
            {isBangla
              ? 'কোনো পোস্ট পাওয়া যায়নি'
              : 'No posts in this category yet'}
          </div>
        )}
      </div>

    </section>
  )
}
