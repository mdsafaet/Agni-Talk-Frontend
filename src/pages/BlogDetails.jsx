import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { FiArrowLeft, FiArrowRight, FiCalendar, FiClock, FiShare2, FiCheck, FiAlertCircle, FiRefreshCw } from 'react-icons/fi'
import DOMPurify from 'dompurify'
import api from '../services/api'
import SEO from '../components/shared/SEO'

const articleStyles = `
  text-[16px] leading-[1.85] text-[#334155] sm:text-[17px]
  [&_p]:mb-5 [&_h2]:mb-3 [&_h2]:mt-9
  [&_h2]:text-[23px] [&_h2]:font-bold [&_h2]:leading-snug [&_h2]:text-[#003366]
  sm:[&_h2]:text-[27px]
  [&_h3]:mb-3 [&_h3]:mt-7 [&_h3]:text-[20px] [&_h3]:font-bold [&_h3]:text-[#003366]
  [&_h4]:mb-2 [&_h4]:mt-5 [&_h4]:text-[17px] [&_h4]:font-bold [&_h4]:text-[#003366]
  [&_strong]:font-bold [&_strong]:text-[#003366]
  [&_ul]:mb-5 [&_ul]:list-disc [&_ul]:pl-6
  [&_ol]:mb-5 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:mb-1.5
  [&_a]:break-words [&_a]:font-semibold [&_a]:text-[#006DA8] [&_a]:underline [&_a]:underline-offset-4
  [&_blockquote]:my-7 [&_blockquote]:rounded-r-xl [&_blockquote]:border-l-4
  [&_blockquote]:border-[#0088D0] [&_blockquote]:bg-[#EDF7FC] [&_blockquote]:px-5 [&_blockquote]:py-4
  [&_blockquote_p:last-child]:mb-0 [&_hr]:my-8 [&_hr]:border-slate-200
  [overflow-wrap:anywhere]
`

function BackLink() {
  return <Link to="/blog" className="group inline-flex items-center gap-2 rounded-lg text-sm font-bold text-[#006DA8] hover:text-[#003366] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0088D0]">
    <FiArrowLeft className="h-4 w-4 transition-transform motion-safe:group-hover:-translate-x-1" aria-hidden="true" /> Back to blog
  </Link>
}

function BrandMark() {
  return <span aria-hidden="true" className="flex h-1 shrink-0 gap-0.5">
    <span className="w-5 rounded-full bg-[#0088D0]" />
    <span className="w-2 rounded-full bg-[#E00010]" />
    <span className="w-2 rounded-full bg-[#F58220]" />
    <span className="w-2 rounded-full bg-[#F8E800]" />
  </span>
}

function LoadingArticle() {
  return <main className="agnitalk-ui min-h-[65vh] bg-[#F8FBFD] px-4 py-10 font-agni-body sm:px-6" role="status">
    <span className="sr-only">Loading article…</span>
    <div aria-hidden="true" className="mx-auto max-w-4xl space-y-5 motion-safe:animate-pulse">
      <div className="h-4 w-28 rounded bg-slate-200" />
      <div className="h-10 w-4/5 rounded-lg bg-slate-200" />
      <div className="h-5 w-2/3 rounded bg-slate-200" />
      <div className="aspect-video rounded-2xl bg-slate-200" />
      <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6">{[1,2,3,4].map(n => <div key={n} className={`h-4 rounded bg-slate-100 ${n === 4 ? 'w-2/3' : 'w-full'}`} />)}</div>
    </div>
  </main>
}

function ShareArticle({ title }) {
  const [feedback, setFeedback] = useState('')
  async function share() {
    try {
      if (navigator.share) {
        await navigator.share({ title, url: window.location.href })
        setFeedback('Shared')
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href)
        setFeedback('Link copied')
      } else {
        setFeedback('Copy the URL from your address bar')
      }
    } catch (err) {
      if (err.name !== 'AbortError') setFeedback('Copy the URL from your address bar')
    }
  }
  return <div className="flex flex-wrap items-center gap-2">
    <button type="button" onClick={share} className="inline-flex items-center gap-2 rounded-lg border border-[#DCE8F1] bg-white px-3.5 py-2 text-sm font-bold text-[#006DA8] transition-colors hover:bg-[#EDF7FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0088D0]">
      {feedback === 'Link copied' ? <FiCheck aria-hidden="true" /> : <FiShare2 aria-hidden="true" />} Share article
    </button>
    <span role="status" className="text-xs text-slate-600">{feedback}</span>
  </div>
}

function ArticleCover({ src, title }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) return null
  return <figure className="m-0 overflow-hidden rounded-2xl border border-[#DFE8EF] bg-white shadow-[0_8px_28px_-12px_rgba(0,51,102,0.16)]">
    <img src={src} alt={title} decoding="async" onError={() => setFailed(true)} className="block h-auto max-h-[500px] w-full object-contain" />
  </figure>
}

export default function BlogDetails() {
  const { slug } = useParams()
  const [result, setResult] = useState(null)
  const [retry, setRetry] = useState(0)
  const current = result?.slug === slug ? result : null
  const loading = !current || current.status === 'loading'
  const post = current?.post

  useEffect(() => {
    const controller = new AbortController()
    setResult({ slug, status: 'loading' })
    api.get(`/blogs/${encodeURIComponent(slug)}`, { signal: controller.signal })
      .then(({ data }) => {
        if (!data?.data?.title || typeof data.data.content !== 'string') throw new Error('Invalid blog response')
        if (!controller.signal.aborted) setResult({ slug, status: 'ready', post: data.data })
      })
      .catch(err => {
        if (!controller.signal.aborted) setResult({ slug, status: err.response?.status === 404 ? 'missing' : 'error' })
      })
    return () => controller.abort()
  }, [slug, retry])

  const path = `/blog/${encodeURIComponent(slug)}`
  if (loading) return <>
    <SEO title="Loading article | AgniTalk" description="Loading the requested AgniTalk article." path={path} />
    <LoadingArticle />
  </>

  if (current.status !== 'ready') return <>
    <SEO title={current.status === 'missing' ? 'Article not found | AgniTalk' : 'Article unavailable | AgniTalk'} description="The requested article is not available." path={path} noindex />
    <main className="agnitalk-ui bg-[#F8FBFD] px-4 py-16 font-agni-body sm:px-6">
      <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center sm:p-12">
        <FiAlertCircle className="mx-auto mb-4 h-10 w-10 text-[#006DA8]" aria-hidden="true" />
        <h1 className="mb-3 text-2xl font-bold text-[#003366] sm:text-3xl">{current.status === 'missing' ? 'Article not found' : 'Unable to load this article'}</h1>
        <p className="mb-6 text-slate-600">{current.status === 'missing' ? 'This article may have been removed or is no longer published.' : 'Please try again or explore other articles.'}</p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          {current.status === 'error' && <button type="button" onClick={() => setRetry(n => n + 1)} className="inline-flex items-center gap-2 rounded-lg bg-[#003366] px-4 py-2.5 font-bold text-white hover:bg-[#006DA8]"><FiRefreshCw aria-hidden="true" /> Try again</button>}
          <BackLink />
        </div>
      </div>
    </main>
  </>

  const html = DOMPurify.sanitize(post.content, {
    ALLOWED_TAGS: ['p', 'br', 'h2', 'h3', 'h4', 'strong', 'b', 'em', 'i', 'u', 's', 'ul', 'ol', 'li', 'blockquote', 'a', 'hr'],
    ALLOWED_ATTR: ['href', 'title'],
  })
  const plain = DOMPurify.sanitize(post.content.replace(/<\/?(?:p|div|h[1-6]|li|br|blockquote)\b[^>]*>/gi, ' '), { ALLOWED_TAGS: [], ALLOWED_ATTR: [] }).replace(/\s+/g, ' ').trim()
  const description = post.excerpt || plain.slice(0, 160)
  const readTime = Math.max(1, Math.ceil(plain.split(/\s+/).filter(Boolean).length / 200))
  const date = post.created_at ? new Date(post.created_at) : null
  const validDate = date && !Number.isNaN(date.getTime())
  const cover = post.cover_image_url || undefined

  return <>
    <SEO title={`${post.title} | AgniTalk`} description={description} path={path} image={cover} type="article" />
    <main className="agnitalk-ui w-full bg-[#F8FBFD] font-agni-body text-[#334155]">
      <article>
        <header className="border-b border-[#DFE8EF] bg-[linear-gradient(135deg,#FFFFFF_0%,#EAF6FC_100%)]">
          <div className="mx-auto max-w-5xl px-4 pb-8 pt-7 sm:px-6 sm:pb-10 sm:pt-9 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-7 flex flex-wrap items-center gap-2 text-sm text-slate-600">
              <Link to="/" className="hover:text-[#006DA8]">Home</Link><span aria-hidden="true">/</span>
              <Link to="/blog" className="hover:text-[#006DA8]">Blog</Link><span aria-hidden="true">/</span>
              <span aria-current="page" className="font-bold text-[#003366]">Article</span>
            </nav>
            <div className="mx-auto max-w-4xl">
              <div className="mb-4 flex items-center gap-2.5 text-[13px] font-bold tracking-wide text-[#006DA8]"><BrandMark /> The AgniTalk Blog</div>
              <h1 className="mb-4 text-[clamp(28px,4.5vw,46px)] font-bold leading-[1.18] tracking-tight text-[#003366] [overflow-wrap:anywhere]">{post.title}</h1>
              {post.excerpt && <p className="mb-6 max-w-3xl text-[16px] leading-relaxed text-[#475569] sm:text-[19px]">{post.excerpt}</p>}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#DCE8F1] pt-4">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-slate-600">
                  {validDate && <time dateTime={date.toISOString()} className="inline-flex items-center gap-2"><FiCalendar className="text-[#006DA8]" aria-hidden="true" />{date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</time>}
                  <span className="inline-flex items-center gap-2"><FiClock className="text-[#B6530A]" aria-hidden="true" />{readTime} min read</span>
                </div>
                <ShareArticle key={slug} title={post.title} />
              </div>
            </div>
          </div>
        </header>
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <div className="mx-auto max-w-4xl space-y-6 sm:space-y-8">
            <ArticleCover key={cover} src={cover} title={post.title} />
            <div className="rounded-2xl border border-[#DFE8EF] bg-white px-5 py-6 shadow-[0_6px_22px_-12px_rgba(0,51,102,0.12)] sm:px-10 sm:py-9 lg:px-14">
              <div className={articleStyles} dangerouslySetInnerHTML={{ __html: html }} />
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5"><BackLink /><ShareArticle key={slug} title={post.title} /></div>
            </div>
            <aside className="relative overflow-hidden rounded-2xl bg-[#003366] p-5 text-white sm:p-7">
              <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-[linear-gradient(90deg,#0088D0_0%,#0088D0_60%,#E00010_60%,#E00010_75%,#F58220_75%,#F58220_90%,#F8E800_90%)]" />
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div><h2 className="mb-1 text-xl font-bold sm:text-2xl">Stay connected with AgniTalk</h2><p className="text-sm leading-relaxed text-white/85">Explore affordable calling rates and discover more features.</p></div>
                <Link to="/rates" className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-[#003366] hover:bg-[#EDF7FC]">Explore calling rates <FiArrowRight aria-hidden="true" /></Link>
              </div>
            </aside>
          </div>
        </div>
      </article>
    </main>
  </>
}
