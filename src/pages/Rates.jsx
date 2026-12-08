import { useOutletContext } from 'react-router-dom'
import Page from '../components/shared/Page'
import Rates from '../components/rates/Rates'
import SEO from '../components/shared/SEO'

export default function RatesPage() {
  const { lang = 'en' } = useOutletContext() ?? {}
  return (
    <>
<SEO
  title={
    lang === 'bn'
      ? 'অগ্নিটক কল রেট | কম খরচে মোবাইলে কল'
      : 'AgniTalk Call Rates | Low Cost Calling Bangladesh'
  }
  description={
    lang === 'bn'
      ? 'অগ্নিটকের দেশীয় ও আন্তর্জাতিক কল রেট দেখুন। সাশ্রয়ী খরচে আইপি ফোন ও ইন্টারনেট দিয়ে কল করুন।'
      : 'Explore AgniTalk local and international calling rates and affordable IP phone tariffs in Bangladesh.'
  }
  path="/rates"
/>
    
    <Page lang={lang}>
      <Rates lang={lang} />
    </Page>

    </>
  )
}
