import { useOutletContext } from 'react-router-dom'
import SEO from '../components/shared/SEO'
import Page from '../components/shared/Page'
import { bn, display } from '../utils/lang'

const REFUND_METHODS = [
  {
    en: {
      method: 'Debit or Credit Card',
      option: 'Debit or Credit Card Payment Reversal',
      time: '10 working days',
    },
    bn: {
      method: 'ডেবিট বা ক্রেডিট কার্ড',
      option: 'ডেবিট বা ক্রেডিট কার্ডে অর্থ ফেরত',
      time: '১০ কার্যদিবস',
    },
  },
  {
    en: {
      method: 'bKash',
      option: 'Mobile Wallet Reversal / bKash',
      time: '5 working days',
    },
    bn: {
      method: 'বিকাশ',
      option: 'বিকাশ মোবাইল ওয়ালেটে অর্থ ফেরত',
      time: '৫ কার্যদিবস',
    },
  },
  {
    en: {
      method: 'Nagad',
      option: 'Mobile Wallet Reversal / Nagad',
      time: '5 working days',
    },
    bn: {
      method: 'নগদ',
      option: 'নগদ মোবাইল ওয়ালেটে অর্থ ফেরত',
      time: '৫ কার্যদিবস',
    },
  },
  {
    en: {
      method: 'AgniTalk Balance',
      option: 'Refund Balance',
      time: '1 working day',
    },
    bn: {
      method: 'অগ্নিটক ব্যালেন্স',
      option: 'ব্যালেন্স ফেরত',
      time: '১ কার্যদিবস',
    },
  },
]

export default function RefundPolicy() {
  const { lang = 'en' } = useOutletContext() ?? {}
  const isBangla = lang === 'bn'

  return (
    <>
      {/* SEO */}
      <SEO
        title={
          isBangla
            ? 'রিফান্ড নীতিমালা | অগ্নিটক – অগ্নি সিস্টেমস পিএলসি'
            : 'Refund Policy | AgniTalk – Agni Systems PLC'
        }
        description={
          isBangla
            ? 'অগ্নিটক ওয়ালেট রিচার্জের রিফান্ড নীতিমালা, ডেবিট ও ক্রেডিট কার্ড, বিকাশ, নগদ এবং অগ্নিটক ব্যালেন্স ফেরতের পদ্ধতি ও সময়সীমা সম্পর্কে জানুন।'
            : 'Learn about AgniTalk wallet recharge refunds, payment reversal options and refund processing times for cards, bKash, Nagad and AgniTalk balance.'
        }
        path="/refund-policy"
        image="/agni-logo.png"
      />

      <Page lang={lang}>
        <div className="bg-[#F8FBFD] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <article
            aria-labelledby="refund-policy-title"
            className="
              mx-auto max-w-5xl overflow-hidden
              rounded-2xl border border-[#DCE6EF]
              bg-white
            "
          >
            {/* AgniTalk Brand Colors */}
            <div
              aria-hidden="true"
              className="flex h-[3px] w-full"
            >
              <span className="flex-1 bg-[#0088D0]" />
              <span className="w-[7%] bg-[#E00010]" />
              <span className="w-[7%] bg-[#F58220]" />
              <span className="w-[7%] bg-[#F8E800]" />
            </div>

            {/* Page Heading */}
            <header
              className="
                border-b border-[#DCE6EF]
                bg-[#F0F7FC]
                px-5 py-6 sm:px-8 sm:py-8
              "
            >
              <div
                className={`
                  mb-2 text-sm text-[#006DA8]
                  sm:text-base
                  ${bn(lang)}
                `}
              >
                {isBangla
                  ? 'অগ্নি সিস্টেমস পিএলসি।'
                  : 'Agni Systems PLC.'}
              </div>

              <h1
                id="refund-policy-title"
                style={display(lang)}
                className={`
                  font-agni-heading
                  text-[clamp(28px,4vw,40px)]
                  leading-tight text-[#003366]
                  ${bn(lang)}
                `}
              >
                {isBangla
                  ? 'রিফান্ড নীতিমালা'
                  : 'Refund Policy'}
              </h1>
            </header>

            {/* Policy Content */}
            <div
              className={`
                space-y-5 px-5 py-6
                font-agni-body
                text-[15px] leading-relaxed
                text-[#334155]
                sm:px-8 sm:py-8 sm:text-[17px]
                ${bn(lang)}
              `}
            >
              <p>
                {isBangla
                  ? 'আপনি যখন আপনার অগ্নিটক ওয়ালেটে অর্থ ক্রয় বা রিচার্জ করেন, তখন আপনি সম্মতি প্রদান করেন যে, আপনার নির্বাচিত এবং অগ্নিটক কর্তৃক অনুমোদিত ক্রেডিট কার্ড বা অন্য কোনো পেমেন্ট পদ্ধতি থেকে অগ্নিটক নির্ধারিত অর্থ গ্রহণ করতে পারবে।'
                  : 'When you buy or recharge your AgniTalk wallet, you agree that AgniTalk may charge to your credit card or other payment method selected by you and approved by AgniTalk.'}
              </p>

              <p>
                {isBangla
                  ? 'অগ্নি সিস্টেমস পিএলসি একটি সেবা প্রদানকারী প্রতিষ্ঠান হিসেবে কাজ করছে। তাই, অগ্নি সিস্টেমস লিমিটেডের একটি সেবা হিসেবে অগ্নিটকে সফলভাবে কোনো সেবা ক্রয় সম্পন্ন হলে সাধারণত কোনো রিটার্ন বা রিফান্ড প্রদান করা হবে না। তবে, কোনো কারিগরি সমস্যার কারণে গ্রাহকের ক্রয়কৃত অর্থ তার অ্যাকাউন্টে যোগ না হলে, গ্রাহকের অভিযোগের ভিত্তিতে রিফান্ড প্রক্রিয়া শুরু করা হবে। সংশ্লিষ্ট পেমেন্ট গেটওয়ে অংশীদারের মাধ্যমে অভিযোগ যাচাই সাপেক্ষে রিফান্ডের পদ্ধতি ও সময়সীমা নিম্নরূপ:'
                  : 'Agni Systems PLC. is working as a service provider. So, AgniTalk, as a service of Agni Systems Ltd will not generally provide any return or refund once it is successfully purchased. But in case of any technical difficulties for which the purchased amount has not been reflected in client account, refund will be initiated upon raising an issue by the client. Subject to validating the dispute with respective payment gateway partner, refund options or methods are as follows:'}
              </p>

              {/* Refund Table */}
              <div
                className="
                  overflow-hidden rounded-xl
                  border border-[#DCE6EF]
                "
              >
                <div
                  className="overflow-x-auto"
                  data-lenis-prevent=""
                >
                  <table
                    className="
                      w-full border-collapse text-left
                      text-[13px] leading-relaxed
                      sm:text-[15px]
                    "
                  >
                    <caption className="sr-only">
                      {isBangla
                        ? 'পেমেন্ট পদ্ধতি অনুযায়ী রিফান্ডের পদ্ধতি ও সময়সীমা'
                        : 'Refund options and processing times by payment method'}
                    </caption>

                    {/* Table Header */}
                    <thead className="bg-[#003366] text-white">
                      <tr>
                        <th
                          scope="col"
                          className="
                            w-[30%] px-3 py-3
                            font-bold [font-synthesis:weight]
                            sm:px-5
                          "
                        >
                          {isBangla
                            ? 'পেমেন্ট পদ্ধতি'
                            : 'Payment Method'}
                        </th>

                        <th
                          scope="col"
                          className="
                            w-[44%] px-3 py-3
                            font-bold [font-synthesis:weight]
                            sm:px-5
                          "
                        >
                          {isBangla
                            ? 'রিফান্ড পদ্ধতি'
                            : 'Refund Option'}
                        </th>

                        <th
                          scope="col"
                          className="
                            w-[26%] px-3 py-3
                            font-bold [font-synthesis:weight]
                            sm:px-5
                          "
                        >
                          {isBangla
                            ? 'রিফান্ডের সময়সীমা'
                            : 'Refund Time'}
                        </th>
                      </tr>
                    </thead>

                    {/* Table Body */}
                    <tbody className="divide-y divide-[#DCE6EF]">
                      {REFUND_METHODS.map((item) => {
                        const content = isBangla
                          ? item.bn
                          : item.en

                        return (
                          <tr
                            key={item.en.method}
                            className="
                              even:bg-[#F8FBFD]
                              transition-colors
                              hover:bg-[#F0F7FC]
                            "
                          >
                            <th
                              scope="row"
                              className="
                                px-3 py-4 align-top
                                font-bold
                                [font-synthesis:weight]
                                text-[#003366]
                                sm:px-5
                              "
                            >
                              {content.method}
                            </th>

                            <td
                              className="
                                px-3 py-4 align-top
                                text-[#334155]
                                sm:px-5
                              "
                            >
                              {content.option}
                            </td>

                            <td
                              className="
                                px-3 py-4 align-top
                                font-bold
                                [font-synthesis:weight]
                                text-[#006DA8]
                                sm:px-5
                              "
                            >
                              {content.time}
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </article>
        </div>
      </Page>
    </>
  )
}