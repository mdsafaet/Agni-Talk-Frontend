import { useOutletContext } from 'react-router-dom'
import Page from '../components/shared/Page'
import FAQ from '../components/faq/FAQ'
import SEO from '../components/shared/SEO'

export default function FAQPage() {
  const { lang = 'en' } = useOutletContext() ?? {}
  return (

    <>

    <SEO
  title={
    lang === 'bn'
      ? 'অগ্নিটক সাধারণ জিজ্ঞাসা ও সহায়তা | রেজিস্ট্রেশন, কল ও রিচার্জ'
      : 'AgniTalk FAQ & Support | Registration, Calls & Recharge'
  }
  description={
    lang === 'bn'
      ? 'অগ্নিটক রেজিস্ট্রেশন, এনআইডি ভেরিফিকেশন, কল রেট, রিচার্জ, ব্যালেন্স, লগইন সমস্যা এবং গ্রাহক সহায়তা সম্পর্কে বিস্তারিত জানুন।'
      : 'Find answers about AgniTalk registration, NID verification, calling rates, recharge, balance, login and technical support.'
  }
  path="/faq"
/>
    
    

    <Page lang={lang}>
      <FAQ lang={lang} />
    </Page>

        </>
  )
}
