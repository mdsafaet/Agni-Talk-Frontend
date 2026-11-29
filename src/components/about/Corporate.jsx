import { motion, useReducedMotion } from 'framer-motion'
import CountUpModule from 'react-countup'
import {
  FiArrowUpRight,
  FiAward,
  FiCalendar,
  FiCloud,
  FiCpu,
  FiGlobe,
  FiHome,
  FiLayers,
  FiGrid,
  FiPhoneCall,
  FiServer,
  FiShield,
  FiTrendingUp,
} from 'react-icons/fi'
import { bn, display } from '../../utils/lang'

// Support both direct and CommonJS-wrapped default exports.
const CountUp =
  typeof CountUpModule === 'function'
    ? CountUpModule
    : CountUpModule.default

const STATS = [
  {
    id: 'experience',
    value: '30+',
    count: 30,
    suffix: '+',
    highlightTag: true,
    Icon: FiAward,
    tag: { en: 'Experience', bn: 'অভিজ্ঞতা' },
    en: 'Years serving Bangladesh',
    bn: 'বছর ধরে বাংলাদেশে সেবা',
  },
  {
    id: 'founded',
    value: '1995',
    highlightTag: true,
    Icon: FiCalendar,
    tag: { en: 'Established', bn: 'প্রতিষ্ঠিত' },
    en: 'Operations began',
    bn: 'কার্যক্রম শুরু',
  },
  {
    id: 'listed',
    value: '2003',
    highlightTag: true,
    Icon: FiTrendingUp,
    tag: { en: 'Publicly listed', bn: 'তালিকাভুক্ত' },
    en: 'Listed on DSE and CSE',
    bn: 'DSE ও CSE-তে তালিকাভুক্ত',
  },
  {
    id: 'iptsp',
    value: '2009',
    highlightTag: true,
    Icon: FiShield,
    tag: { en: 'IP telephony', bn: 'আইপি টেলিফোনি' },
    en: 'IPTSP licence obtained',
    bn: 'IPTSP লাইসেন্স অর্জন',
  },
]

const INFRASTRUCTURE = [
  {
    id: 'isp',
    Icon: FiGlobe,
    badge: { en: 'BTRC Licensed', bn: 'বিটিআরসি অনুমোদিত' },
    en: 'Nationwide ISP licence',
    bn: 'দেশব্যাপী ISP লাইসেন্স',
    detail: {
      en: 'Authorized nationwide internet & data connectivity across Bangladesh.',
      bn: 'সারা বাংলাদেশে অনুমোদিত ইন্টারনেট ও ডাটা কানেক্টিভিটি সেবা।',
    },
  },
  {
    id: 'fiber',
    Icon: FiServer,
    badge: { en: 'Since 2006', bn: '২০০৬ থেকে' },
    en: 'Fiber-optic deployment since 2006',
    bn: '২০০৬ সাল থেকে ফাইবার-অপটিক নেটওয়ার্ক স্থাপন',
    detail: {
      en: 'High-capacity optical fiber backbone built for low-latency voice & data.',
      bn: 'কম ল্যাটেন্সির ভয়েস ও ডাটার জন্য উচ্চক্ষমতার অপটিক্যাল ফাইবার ব্যাকবোন।',
    },
  },
  {
    id: 'icx',
    Icon: FiPhoneCall,
    badge: { en: 'Since 2012', bn: '২০১২ থেকে' },
    en: 'ICX operator licence obtained in 2012',
    bn: '২০১২ সালে ICX অপারেটর লাইসেন্স অর্জন',
    detail: {
      en: 'Carrier-grade interconnection exchange routing domestic & international calls.',
      bn: 'দেশীয় ও আন্তর্জাতিক কল রাউটিংয়ের জন্য ক্যারিয়ার-গ্রেড ইন্টারকানেকশন এক্সচেঞ্জ।',
    },
  },
]

const SERVICES = [
  {
    id: 'corporate-internet',
    Icon: FiGlobe,
    en: 'Corporate internet',
    bn: 'কর্পোরেট ইন্টারনেট',
    desc: {
      en: 'Dedicated enterprise bandwidth with SLA-backed uptime',
      bn: 'SLA-সমর্থিত নিরবচ্ছিন্ন ডেডিকেটেড এন্টারপ্রাইজ ব্যান্ডউইথ',
    },
  },
  {
    id: 'home-internet',
    Icon: FiHome,
    en: 'Home internet',
    bn: 'হোম ইন্টারনেট',
    desc: {
      en: 'High-speed FTTP fiber broadband for everyday households',
      bn: 'দৈনন্দিন ব্যবহারের জন্য দ্রুতগতির FTTP ফাইবার ব্রডব্যান্ড',
    },
  },
  {
    id: 'cloud-services',
    Icon: FiCloud,
    en: 'Cloud services',
    bn: 'ক্লাউড সেবা',
    desc: {
      en: 'Scalable local cloud hosting and managed infrastructure',
      bn: 'স্কেলেবল লোকাল ক্লাউড হোস্টিং ও ম্যানেজড অবকাঠামো',
    },
  },
  {
    id: 'vps',
    Icon: FiCpu,
    en: 'VPS',
    bn: 'VPS',
    desc: {
      en: 'Isolated virtual private servers with full root control',
      bn: 'সম্পূর্ণ রুট কন্ট্রোলসহ আইসোলেটেড ভার্চুয়াল প্রাইভেট সার্ভার',
    },
  },
  {
    id: 'telephony',
    Icon: FiPhoneCall,
    en: 'Telephony',
    bn: 'টেলিফোনি',
    desc: {
      en: '09606 IPTSP voice solutions & AgniTalk cloud calling',
      bn: '০৯৬০৬ IPTSP ভয়েস সলিউশন ও AgniTalk ক্লাউড কলিং',
    },
  },
  {
    id: 'co-location',
    Icon: FiLayers,
    en: 'Co-location',
    bn: 'কো-লোকেশন',
    desc: {
      en: 'Secure data center rack space, redundant power & cooling',
      bn: 'নিরাপদ ডাটা সেন্টার র‍্যাক স্পেস, ব্যাকআপ পাওয়ার ও কুলিং',
    },
  },
  {
    id: 'erp-software',
    Icon: FiGrid,
    en: 'ERP & Business Software Solutions',
    tags: {
      en: ['ERP', 'CRM', 'HRM', 'Inventory', 'Accounting', 'Automation', 'Dynamic Website'],
      bn: ['ERP', 'CRM', 'HRM', 'ইনভেন্টরি', 'অ্যাকাউন্টিং', 'অটোমেশন', 'ডায়নামিক ওয়েবসাইট'],
    },
    bn: 'ERP ও বিজনেস সফটওয়্যার সলিউশন',
    desc: {
      en: 'Integrated software and dynamic website development to streamline business operations and strengthen your online presence.',
      bn: 'ব্যবসায়িক কার্যক্রম সহজ করতে এবং অনলাইন উপস্থিতি শক্তিশালী করতে সমন্বিত সফটওয়্যার ও ডায়নামিক ওয়েবসাইট ডেভেলপমেন্ট।',
    },
  },
]

const palette = [
  { accent: '#0088D0', ink: '#005B8C', tint: '#EDF7FC' },
  { accent: '#F58220', ink: '#98500C', tint: '#FFF5EB' },
  { accent: '#E00010', ink: '#A61520', tint: '#FFF0F1' },
  { accent: '#F8E800', ink: '#786800', tint: '#FFFCE5' },
]

function BrandMark({ children, lang, light = false }) {
  return <div className={`mb-3 flex flex-wrap items-center gap-2.5 text-[14px] font-bold [font-synthesis:weight] ${light ? 'text-white' : 'text-[#006DA8]'} ${bn(lang)}`}>
    <span aria-hidden="true" className="flex h-1 shrink-0 gap-0.5">
      <span className={`w-5 rounded-full ${light ? 'bg-white' : 'bg-[#0088D0]'}`} />
      <span className="w-2 rounded-full bg-[#E00010]" />
      <span className="w-2 rounded-full bg-[#F58220]" />
      <span className="w-2 rounded-full bg-[#F8E800]" />
    </span>{children}
  </div>
}

function Reveal({ children, reduced, index = 0, className = '' }) {
  return <motion.div initial={reduced ? false : { opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: reduced ? 0 : 0.4, delay: reduced ? 0 : index * 0.045 }}
    className={className}>{children}</motion.div>
}

function BrandIcon({ Icon, theme }) {
  return <span aria-hidden="true" style={{ backgroundColor: theme.tint, color: theme.ink }}
    className="grid h-12 w-12 shrink-0 place-items-center rounded-xl">
    <Icon size={24} strokeWidth={1.8} />
  </span>
}

function StatCard({ stat, index, lang, reduced }) {
  const theme = palette[index % palette.length]
  return <Reveal reduced={reduced} index={index} className="h-full">
    <article style={{ '--accent': theme.accent, '--ink': theme.ink }}
      className="relative flex h-full min-h-[168px] flex-col overflow-hidden rounded-xl border border-[#DCE7EF] bg-white p-5 transition-colors hover:border-[var(--accent)]">
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-[var(--accent)]" />
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className={`text-[15px] font-bold [font-synthesis:weight] text-[var(--ink)] ${bn(lang)}`}>{stat.tag[lang]}</span>
        <BrandIcon Icon={stat.Icon} theme={theme} />
      </div>
      <div aria-label={stat.value} className="font-agni-body text-[clamp(38px,4vw,52px)] font-bold leading-none tabular-nums text-[#002B55] [font-synthesis:weight]">
        {typeof stat.count === 'number' && reduced === false && CountUp ? <CountUp start={0} end={stat.count} suffix={stat.suffix} duration={1.4} enableScrollSpy scrollSpyOnce /> : stat.value}
      </div>
      <p className={`mb-0 mt-2 text-[16px] leading-relaxed text-[#334155] ${bn(lang)}`}>{stat[lang]}</p>
    </article>
  </Reveal>
}

function DetailCard({ item, index, lang, reduced, infrastructure = false }) {
  const theme = palette[index % palette.length]
  return <Reveal reduced={reduced} index={index} className="h-full">
    <article style={{ '--accent': theme.accent }} className="group flex h-full flex-col rounded-xl border border-[#DCE7EF] bg-white p-5 transition-[border-color,transform] duration-200 hover:border-[var(--accent)] motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <BrandIcon Icon={item.Icon} theme={theme} />
        {infrastructure && <span style={{ backgroundColor: theme.tint, color: theme.ink }} className={`rounded-md px-2.5 py-1 text-[13px] font-bold [font-synthesis:weight] ${bn(lang)}`}>{item.badge[lang]}</span>}
      </div>
      <h4 className={`m-0 font-agni-body text-[21px] font-bold leading-[1.3] text-[#002B55] [font-synthesis:weight] ${bn(lang)}`} style={lang === 'bn' ? undefined : { fontFamily: 'Questrial, sans-serif' }}>{item[lang]}</h4>
      <p className={`mb-0 mt-2 text-[16px] leading-[1.6] text-[#334155] ${bn(lang)}`}>{(infrastructure ? item.detail : item.desc)[lang]}</p>
      {item.tags && (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label={lang === 'bn' ? 'সফটওয়্যার সেবা' : 'Software services'}>
          {item.tags[lang].map((tag) => (
            <li key={tag} className={`rounded-md border border-[#D6E9F5] bg-[#EDF7FC] px-2.5 py-1.5 font-agni-body text-[14px] font-bold text-[#005B8C] [font-synthesis:weight] ${bn(lang)}`}>{tag}</li>
          ))}
        </ul>
      )}
    </article>
  </Reveal>
}

export default function Corporate({ lang = 'en' }) {
  const language = lang === 'bn' ? 'bn' : 'en'
  const isBangla = language === 'bn'
  const reduced = useReducedMotion()
  const heading = `font-agni-heading text-[#003366] ${bn(language)}`
  const body = isBangla ? undefined : { fontFamily: 'Questrial, sans-serif' }
  return (
    <section id="corporate" lang={language} aria-labelledby="corporate-title" style={body}
      className={`agnitalk-ui w-full bg-[#F5F9FC] font-agni-body py-8! sm:py-12! ${bn(language)}`}>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal reduced={reduced}>
          <div className="relative isolate overflow-hidden rounded-2xl bg-[#103C60] px-5 py-5 sm:px-8 sm:py-6 lg:px-10">
            <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 hidden w-[310px] border-l border-white/10 bg-[#194C72] lg:block" />
            <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-10">
              <div className="min-w-0">
                <BrandMark lang={language} light>{isBangla ? 'অগ্নি সিস্টেমস সম্পর্কে' : 'About Agni Systems'}</BrandMark>
                <h2 id="corporate-title" style={display(language)} className={`m-0 font-agni-heading text-[clamp(26px,3vw,38px)] leading-[1.15] text-white ${bn(language)}`}>
                  {isBangla ? <>অগ্নি সিস্টেমস PLC. <span className="text-[#A8DFFF]">১৯৯৫ সাল থেকে</span> বাংলাদেশের সংযোগ সেবায়</> : <>Agni Systems PLC. <span className="block text-[#A8DFFF]">Connecting Bangladesh</span> Since 1995</>}
                </h2>
                <p className="mb-0 mt-3 max-w-2xl text-[16px] leading-[1.55] text-[#E1EDF6]">{isBangla ? 'অগ্নি সিস্টেমস PLC. সারা বাংলাদেশে ব্যক্তি ও প্রতিষ্ঠানের জন্য ইন্টারনেট, ডাটা ও টেলিফোনি সেবা প্রদান করে। ঢাকায় প্রধান কার্যালয়ের পাশাপাশি দেশের বিভিন্ন জেলায় প্রতিষ্ঠানটির অফিস রয়েছে।' : 'Agni Systems PLC. provides internet, data and telephony services to individuals and businesses across Bangladesh. Its main office is in Dhaka, with offices in districts across the country.'}</p>
                <a href="https://agni.com/about/" target="_blank" rel="noopener noreferrer" className="group mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-5 py-3 text-[15px] font-bold text-[#003366] no-underline [font-synthesis:weight] hover:bg-[#EAF6FC] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                  {isBangla ? 'অগ্নি সিস্টেমস সম্পর্কে আরও জানুন' : 'More about Agni Systems'}<FiArrowUpRight aria-hidden="true" /><span className="sr-only">{isBangla ? '(নতুন ট্যাবে খুলবে)' : '(opens in a new tab)'}</span>
                </a>
              </div>
<div
  className="
    flex w-full min-w-0
    items-center justify-center
    lg:justify-end
  "
>
  <img
    src="/images/banner%20with%20QR%20Code.jpeg"
    alt="AgniTalk promotional banner with download QR code"
    width={913}
    height={1280}
    className="
      block h-auto
      w-[220px]
      max-w-full
      object-contain
      rounded-lg
      sm:w-[260px]
      lg:w-[300px]
      xl:w-[320px]
    "
    loading="lazy"
    decoding="async"
  />
</div>
            </div>
          </div>
        </Reveal>
        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {STATS.map((stat,index) => <StatCard key={stat.id} {...{stat,index,reduced}} lang={language} />)}
        </div>
        <section aria-labelledby="corporate-infrastructure-title" className="mt-10 sm:mt-12">
          <BrandMark lang={language}>{isBangla ? 'নেটওয়ার্ক ও অবকাঠামো' : 'Network & Infrastructure'}</BrandMark>
          <h3 id="corporate-infrastructure-title" style={display(language)} className={`mb-5 text-[clamp(24px,3vw,32px)] leading-tight ${heading}`}>{isBangla ? 'আমাদের নেটওয়ার্কের ভিত্তি' : 'Our Network Foundation'}</h3>
          <div className="grid gap-4 md:grid-cols-3">{INFRASTRUCTURE.map((item,index) => <DetailCard key={item.id} {...{item,index,reduced}} lang={language} infrastructure />)}</div>
        </section>
        <section aria-labelledby="corporate-services-title" className="mt-10 border-t border-[#DCE7EF] pt-8 sm:mt-12">
          <BrandMark lang={language}>{isBangla ? 'আমাদের সেবা' : 'Our services'}</BrandMark>
          <h3 id="corporate-services-title" style={display(language)} className={`m-0 text-[clamp(24px,3vw,32px)] leading-tight ${heading}`}>{isBangla ? 'বাড়ি ও ব্যবসার জন্য সংযোগ' : 'Connectivity for homes and businesses'}</h3>
          <p className="mb-5 mt-3 max-w-3xl text-[16px] leading-relaxed text-[#334155]">{isBangla ? 'ইন্টারনেট সংযোগের পাশাপাশি অগ্নি সিস্টেমস ক্লাউড, হোস্টিং অবকাঠামো, টেলিফোনি, বিজনেস সফটওয়্যার সলিউশন ও ডায়নামিক ওয়েবসাইট ডেভেলপমেন্ট সেবা প্রদান করে।' : 'Alongside internet access, Agni Systems offers cloud, hosting infrastructure, telephony, business software solutions and dynamic website development.'}</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.filter(item => !item.tags).map((item, index) => {
              const theme = palette[index % palette.length]
              return (
                <Reveal key={item.id} reduced={reduced} index={index} className="h-full">
                  <article style={{ '--accent': theme.accent }} className="flex h-full items-start gap-4 rounded-xl border border-[#DCE7EF] bg-white p-5 transition-colors hover:border-[var(--accent)]">
                    <BrandIcon Icon={item.Icon} theme={theme} />
                    <div className="min-w-0">
                      <h4 style={isBangla ? undefined : { fontFamily: 'Questrial, sans-serif', fontWeight: 700, fontSynthesis: 'weight' }} className={`m-0 font-agni-body text-[20px] font-bold leading-snug text-[#002B55] ${bn(language)}`}>{item[language]}</h4>
                      <p className="mb-0 mt-2 text-[16px] leading-relaxed text-[#334155]">{item.desc[language]}</p>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
          {SERVICES.filter(item => item.tags).map(item => (
            <Reveal key={item.id} reduced={reduced} className="mt-4">
              <article className="relative overflow-hidden rounded-xl border border-[#C9DFEE] bg-[#EAF4FC] p-5 sm:p-7">
                <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-[#0088D0]" />
                <div className="grid items-center gap-6 lg:grid-cols-[1fr_1.15fr] lg:gap-8">
                  <div className="min-w-0">
                    <div className="mb-3 flex items-center gap-3">
                      <BrandIcon Icon={item.Icon} theme={palette[0]} />
                      <span className="text-[14px] font-bold text-[#006DA8] [font-synthesis:weight]">{isBangla ? 'ডিজিটাল সলিউশন' : 'Digital Solutions'}</span>
                    </div>
                    <h4 style={isBangla ? undefined : { fontFamily: 'Questrial, sans-serif', fontWeight: 700, fontSynthesis: 'weight' }} className={`m-0 font-agni-body text-[24px] font-bold leading-tight text-[#002B55] ${bn(language)}`}>{item[language]}</h4>
                    <p className="mb-0 mt-3 max-w-xl text-[16px] leading-relaxed text-[#334155]">{item.desc[language]}</p>
                  </div>
                  <ul aria-label={isBangla ? 'সফটওয়্যার সেবা' : 'Software services'} className="m-0 grid list-none grid-cols-2 gap-2.5 p-0 sm:grid-cols-3">
                    {item.tags[language].map((tag, index) => {
                      const Icon = [FiGrid, FiPhoneCall, FiAward, FiLayers, FiTrendingUp, FiCpu, FiGlobe][index] || FiGrid
                      const theme = palette[index % palette.length]
                      return (
                        <li key={tag} className={`flex min-h-[62px] min-w-0 items-center gap-2 rounded-lg border border-[#D5E5F0] bg-white px-3 py-3 ${index === item.tags[language].length - 1 ? 'col-span-2 sm:col-span-3' : ''}`}>
                          <Icon aria-hidden="true" size={20} style={{ color: theme.ink }} className="shrink-0" />
                          <span style={isBangla ? undefined : { fontFamily: 'Questrial, sans-serif', fontWeight: 700, fontSynthesis: 'weight' }} className="break-words text-[15px] font-bold leading-snug text-[#002B55]">{tag}</span>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </section>
      </div>
    </section>
  )
}
