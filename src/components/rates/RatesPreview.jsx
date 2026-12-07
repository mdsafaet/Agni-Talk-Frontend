import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ReactCountryFlag from 'react-country-flag'
import {
  FiArrowRight,
  FiCheck,
  FiGlobe,
  FiPhoneCall,
  FiSmartphone,
} from 'react-icons/fi'
import { bn, display } from '../../utils/lang'

import api from '../../services/api'

function useCallingRates() {
  const [rates, setRates] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [retry, setRetry] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError(false)
    api.get('/calling-rates', { signal: controller.signal })
      .then(({ data }) => {
        const rows = [data, data?.data, data?.data?.data, data?.rates, data?.data?.rates, data?.calling_rates, data?.data?.calling_rates].find(Array.isArray)
        if (!rows) throw new Error('Invalid calling rates response')
        const valid = rows.flatMap(row => {
          const country = String(row?.country ?? '').trim()
          const rawPrefix = String(row?.prefix ?? '').trim()
          const rawRate = row?.rate_per_minute
          const rate = Number(rawRate)
          if (!country || !rawPrefix || rawRate == null || String(rawRate).trim() === '' || !Number.isFinite(rate) || rate < 0) return []
          const prefix = rawPrefix.startsWith('+') ? rawPrefix : `+${rawPrefix}`
          const local = /^bangladesh(?:\b|$)/i.test(country) || country.includes('বাংলাদেশ') || /^\+880/.test(prefix)
          return [{ ...row, country, prefix, rate, category: local ? 'local' : 'international' }]
        })
        if (rows.length && !valid.length) throw new Error('No valid calling rates returned')
        if (!controller.signal.aborted) setRates(valid)
      })
      .catch(err => { if (!controller.signal.aborted) { console.error('Calling rates request failed:', err.message); setRates([]); setError(true) } })
      .finally(() => { if (!controller.signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [retry])
  return { rates, loading, error, reload: () => setRetry(v => v + 1) }
}

function formatRate(value, lang) {
  return new Intl.NumberFormat(lang === 'bn' ? 'bn-BD' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 4 }).format(value)
}


const FEATURED_RATES = [
  {
    id: 'app',
    prefix: '09606',
    countries: [],
    isFree: true,
    en: {
      badge: 'Zero Cost',
      title: 'App to App Calls & IM',
      subtitle: 'AgniTalk to AgniTalk Worldwide',
      rate: 'FREE',
      unit: 'forever',
      highlights: [
        'Unlimited HD voice & 6-person video',
        'End-to-end TLS encrypted messaging',
        '70% lower data with Byte Saver™',
      ],
    },
    bn: {
      badge: 'সম্পূর্ণ ফ্রি',
      title: 'অ্যাপ-টু-অ্যাপ কল ও আইএম',
      subtitle: 'বিশ্বজুড়ে AgniTalk থেকে AgniTalk',
      rate: 'FREE',
      unit: 'সবসময়',
      highlights: [
        'আনলিমিটেড এইচডি ভয়েস ও ভিডিও কল',
        'সম্পূর্ণ TLS এনক্রিপ্টেড মেসেজিং',
        'Byte Saver™ প্রযুক্তিতে ৭০% কম ডাটা',
      ],
    },
  },
  {
    id: 'mobile',
    prefix: '—',
    countries: ['BD'],
    isFree: false,
    en: {
      badge: 'Most Popular',
      title: 'BD Mobile & Landlines',
      subtitle: 'GP, Robi, Banglalink, Teletalk & BTCL',
      rate: '—',
      unit: '/ min',
      highlights: [
        'BTRC standard floor rate + 15% VAT',
        'True 1-second pulse billing',
        'No connection fee or hidden charges',
      ],
    },
    bn: {
      badge: 'সবচেয়ে জনপ্রিয়',
      title: 'বাংলাদেশ মোবাইল ও ল্যান্ডলাইন',
      subtitle: 'জিপি, রবি, বাংলালিংক, টেলিটক ও বিটিসিএল',
      rate: '—',
      unit: '/ মিনিট',
      highlights: [
        'BTRC স্ট্যান্ডার্ড ফ্লোর রেট + ১৫% ভ্যাট',
        'প্রকৃত ১-সেকেন্ড পালস বিলিং',
        'কোনো সংযোগ ফি বা লুকানো চার্জ নেই',
      ],
    },
  },
  {
    id: 'international',
    prefix: '—',
    countries: ['SA', 'US', 'GB'],
    isFree: false,
    en: {
      badge: 'Global Routes',
      title: 'International Calling',
      subtitle: '',
      rate: '—',
      unit: '/ min from',
      highlights: [
        'Crystal-clear IPTSP international routes',
      ],
    },
    bn: {
      badge: 'আন্তর্জাতিক রুট',
      title: 'আন্তর্জাতিক কল রেট',
      subtitle: '',
      rate: '—',
      unit: '/ মিনিট থেকে',
      highlights: [
        'স্পষ্ট এইচডি আন্তর্জাতিক ভয়েস কোয়ালিটি',
      ],
    },
  },
]

const COUNTRY_NAMES = {
  BD: 'Bangladesh',
  SA: 'Saudi Arabia',
  US: 'United States',
  GB: 'United Kingdom',
  AE: 'United Arab Emirates',
  MY: 'Malaysia',
  CA: 'Canada',
}

export default function RatesPreview({ lang = 'en', to = '/rates' }) {
  const isBangla = lang === 'bn'
  const { rates, loading, error, reload } = useCallingRates()
  const featured = FEATURED_RATES.map(item => {
    if (item.isFree) return item
    const local = item.id === 'mobile'
    const rows = rates.filter(row => row.category === (local ? 'local' : 'international')).sort((a, b) => a.rate - b.rate)
    const minimum = rows.length ? Math.min(...rows.map(row => row.rate)) : null
    const value = loading ? '…' : error || minimum === null ? '—' : `৳${formatRate(minimum, lang)}`
    const preferredPrefixes = ['+966', '+971', '+60', '+1', '+44']
    const priority = row => {
      const index = preferredPrefixes.indexOf(row.prefix)
      return index < 0 ? preferredPrefixes.length : index
    }
    const ordered = [...rows].sort((a, b) => priority(a) - priority(b) || a.rate - b.rate)
    const names = [...new Set(ordered.map(row => row.country))].slice(0, 5)
    const codes = local && rows.length ? ['BD'] : [...new Set(ordered.map(row => Object.keys(COUNTRY_NAMES).find(code => COUNTRY_NAMES[code].toLowerCase() === row.country.toLowerCase())))].filter(Boolean).slice(0, 3)
    const examples = ordered.slice(0, 4).map(row => `${row.country} ৳${formatRate(row.rate, lang)}`)
    const highlights = (copy, suffix) => local ? copy.highlights : [
      ...(examples.length ? [examples.slice(0, 2).join(' · ') + suffix] : []),
      ...(examples.length > 2 ? [examples.slice(2).join(' · ') + suffix] : []),
      copy.highlights[0],
    ]
    return {
      ...item,
      prefix: [...new Set(ordered.map(row => row.prefix))].slice(0, local ? 1 : 3).join(' · ') || '—',
      countries: codes,
      en: { ...item.en, subtitle: local ? item.en.subtitle : names.join(', ') || '—', rate: value, unit: rows.length > 1 && local ? '/ min from' : item.en.unit, highlights: highlights(item.en, '/min') },
      bn: { ...item.bn, subtitle: local ? item.bn.subtitle : names.join(', ') || '—', rate: value, unit: rows.length > 1 && local ? '/ মিনিট থেকে' : item.bn.unit, highlights: highlights(item.bn, '/মিনিট') },
    }
  })

  return (
    <section
      id="rates-preview"
      lang={lang}
      aria-labelledby="rates-preview-title"
      className="
        agnitalk-ui relative isolate overflow-hidden
        border-b border-slate-200/80
        bg-[#F3F7FA]
        py-8! sm:py-10! lg:py-12!
      "
    >
      {/* Restrained navy-to-blue backdrop, with a clean light lower surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[62%] lg:h-[62%] bg-[linear-gradient(125deg,#123B60_0%,#194E77_60%,#24658D_100%)]"
      />
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header on Dark Navy Stage */}
        <div className="mb-7 flex flex-col items-start justify-between gap-4 sm:mb-9 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
<div className="mb-3 flex items-center gap-2.5 ">
              <span aria-hidden="true" className="flex h-1 gap-0.5">
                <span className="w-5 rounded-full bg-[#0088D0]" />
                <span className="w-2 rounded-full bg-[#E00010]" />
                <span className="w-2 rounded-full bg-[#F58220]" />
                <span className="w-2 rounded-full bg-[#F8E800]" />
              </span>
              <span className={`text-[13px] font-bold tracking-wide text-white ${bn(lang)}`}>
                {isBangla ? 'স্বচ্ছ BTRC ট্যারিফ' : 'Transparent Call Rates'}
              </span>
            </div>

            <h2
              id="rates-preview-title"
              className={`text-[clamp(26px,4vw,40px)] font-bold [font-synthesis:weight] leading-tight text-white ${bn(lang)}`}
              style={display(lang)}
            >
              {isBangla
                ? 'সাশ্রয়ী কল রেট, কোনো লুকানো চার্জ নেই'
                : 'Simple, Transparent Calling Rates'}
            </h2>

            <p
              className={`mt-1.5 text-sm sm:text-base leading-relaxed text-[#E2EDF6] ${bn(lang)}`}
            >
              {isBangla
                ? 'কোনো সংযোগ ফি নেই • ১-সেকেন্ড পালস • ৭০% কম ডাটা খরচ'
                : 'No connection fees • True 1-Second Pulse • 70% Lower Data Usage'}
            </p>
          </div>

          <Link
            to={to}
            className={`
              group inline-flex shrink-0 items-center gap-2.5 rounded-xl
              bg-white/10 border border-white/40 px-5 py-2.5 text-sm font-bold [font-synthesis:weight]
              text-white shadow-sm
              transition-[background-color,transform] duration-200
              hover:bg-white/20
              focus-visible:outline-2 focus-visible:outline-offset-2
              focus-visible:outline-white
              motion-safe:hover:-translate-y-0.5
              ${bn(lang)}
            `}
          >
            <span>
              {isBangla
                ? 'সব দেশের রেট ও ক্যালকুলেটর দেখুন'
                : 'View All Rates & Calculator'}
            </span>
            <FiArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1"
            />
          </Link>
        </div>

        {error && <div role="alert" className="mb-4 text-sm text-white">{isBangla ? 'রেট লোড করা যায়নি।' : 'Unable to load calling rates.'} <button type="button" onClick={reload} className="underline">{isBangla ? 'আবার চেষ্টা করুন' : 'Try again'}</button></div>}
        {/* 3-Card Grid: Standard Card Brightness + Rich Blue Hover + Questrial Text */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-3">
          {featured.map((item) => {
            const t = isBangla ? item.bn : item.en

            return (
              <div
                key={item.id}



                className="group relative h-full "
              >
                

                <Link
                  to={to}
                  className="
                    relative flex h-full flex-col overflow-hidden
                    rounded-xl border border-slate-200/90 bg-white p-4 sm:p-5
                    font-agni-body
                    shadow-[0_6px_18px_-4px_rgba(15,23,42,0.1)]
                    hover:border-[#006DA8]/60 hover:bg-[#F0F8FC]
                    hover:shadow-[0_16px_32px_-8px_rgba(0,109,168,0.12)]
                    
                    transition-[transform,box-shadow,border-color,background-color]
                    duration-200 ease-out
                    focus-visible:outline-2 focus-visible:outline-offset-4
                    focus-visible:outline-[#006DA8]
                    motion-safe:hover:-translate-y-1
                    motion-reduce:transition-none
                  "
                >
                  {/* Top Accent Bar */}
                  <span
                    aria-hidden="true"
                    className={`
                      absolute inset-x-0 top-0 h-[3px] transition-colors
                      ${
                        item.isFree ? 'bg-[#F58220]' : item.id === 'mobile' ? 'bg-[#0088D0]' : 'bg-[#E00010]'
                      }
                    `}
                  />

                  {/* Top Pill + Prefix */}
                  <div className="mb-3 flex items-center justify-between gap-2 pt-0.5">
                    <span
                      className={`
                        inline-flex items-center gap-1.5 rounded-full
                        border border-slate-200/80 bg-[#F8FAFC]
                        px-2.5 py-0.5 font-agni-body text-[13px] font-semibold [font-synthesis:weight]
                        text-slate-700 transition-colors
                        group-hover:border-[#006DA8]/30 group-hover:bg-white group-hover:text-[#006DA8]
                        ${bn(lang)}
                      `}
                    >
                      {item.id === 'app' && (
                        <FiSmartphone className="h-3 w-3 text-[#006DA8]" />
                      )}
                      {item.id === 'mobile' && (
                        <FiPhoneCall className="h-3 w-3 text-[#006DA8]" />
                      )}
                      {item.id === 'international' && (
                        <FiGlobe className="h-3 w-3 text-[#006DA8]" />
                      )}
                      {t.badge}
                    </span>

                    <span
                      className="
                        rounded-lg border border-slate-200/80 bg-[#F8FAFC] px-2 py-0.5
                        font-agni-body text-[13px] text-slate-700 transition-colors
                        group-hover:border-[#006DA8]/30 group-hover:bg-white group-hover:text-[#006DA8]
                      "
                    >
                      {item.prefix}
                    </span>
                  </div>

                  {/* Title & Flags Row (Questrial) */}
                  <div className="mb-3.5 flex items-start justify-between gap-2.5">
                    <div className="min-w-0">
                      <h3
                        className={`mb-0.5 font-agni-body text-[17px] sm:text-[18px] font-bold [font-synthesis:weight] leading-snug text-[#003366] transition-colors group-hover:text-[#005B8C] ${bn(lang)}`}
                      >
                        {t.title}
                      </h3>
                      <p
                        className={`font-agni-body text-[13px] text-slate-700 transition-colors group-hover:text-slate-700 ${bn(lang)}`}
                      >
                        {t.subtitle}
                      </p>
                    </div>

                    {item.countries.length > 0 && (
                      <div className="flex shrink-0 items-center gap-1">
                        {item.countries.map((code) => (
                          <span
                            key={code}
                            className="
                              flex h-8 w-8 items-center justify-center rounded-lg
                              border border-slate-200/80 bg-[#F8FAFC]
                              transition-colors group-hover:border-[#006DA8]/30 group-hover:bg-white
                            "
                          >
                            <ReactCountryFlag
                              countryCode={code}
                              svg
                              title={COUNTRY_NAMES[code]}
                              aria-label={COUNTRY_NAMES[code]}
                              style={{
                                width: '18px',
                                height: '13px',
                                objectFit: 'cover',
                                borderRadius: '2px',
                              }}
                            />
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Rate Display (Questrial) */}
                  <div
                    className="
                      mb-3.5 rounded-xl border border-slate-200/75 bg-[#F8FAFC] px-3.5 py-2.5
                      transition-colors group-hover:border-[#006DA8]/25 group-hover:bg-white/90
                    "
                  >
                    <div className="flex items-baseline gap-2">
                      <span
                        className={`
                          font-agni-body text-[34px] sm:text-[40px]
                          font-bold [font-synthesis:weight] leading-none tracking-tight transition-colors
                          ${
                            item.isFree
                              ? 'text-[#98500C]'
                              : 'text-[#003366] group-hover:text-[#006DA8]'
                          }
                        `}
                      >
                        {t.rate}
                      </span>

                      {t.unit && (
                        <span
                          className={`font-agni-body text-[13px] sm:text-sm font-medium text-slate-700 transition-colors group-hover:text-slate-700 ${bn(lang)}`}
                        >
                          {t.unit}
                        </span>
                      )}
                    </div>
                  </div>

                  <ul className="mb-4 flex flex-col gap-1.5">
                    {t.highlights.map((point, index) => (
                      <li
                        key={index}
                        className={`flex items-start gap-2 font-agni-body text-[13px] sm:text-[13px] text-slate-700 transition-colors group-hover:text-slate-700 ${bn(lang)}`}
                      >
                        <span
                          aria-hidden="true"
                          className="
                            mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full
                            bg-[#EDF7FC] text-[#006DA8] transition-colors
                            group-hover:bg-white
                          "
                        >
                          <FiCheck className="h-2.5 w-2.5" />
                        </span>
                        <span className="leading-snug">{point}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Card Footer Action (Questrial) */}
                  <div
                    className="
                      mt-auto flex items-center justify-between gap-2
                      border-t border-slate-100 pt-3 transition-colors
                      group-hover:border-[#006DA8]/20
                    "
                  >
                    <span
                      className={`
                        font-agni-body text-[13px] font-bold [font-synthesis:weight]
                        text-[#003366] transition-colors group-hover:text-[#006DA8]
                        ${bn(lang)}
                      `}
                    >
                      {isBangla
                        ? 'রেট বিস্তারিত ও ক্যালকুলেটর'
                        : 'See full tariff & calculator'}
                    </span>

                    <span
                      aria-hidden="true"
                      className="
                        flex h-7 w-7 items-center justify-center rounded-full
                        bg-[#EDF7FC] text-[#006DA8] transition-all duration-200
                        group-hover:bg-[#006DA8] group-hover:text-white
                        motion-safe:group-hover:translate-x-1
                      "
                    >
                      <FiArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
