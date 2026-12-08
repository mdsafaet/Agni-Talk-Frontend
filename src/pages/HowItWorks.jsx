import { useOutletContext } from 'react-router-dom'
import Page from '../components/shared/Page'
import HowItWorks from '../components/howItWorks/HowItWorks'
import SEO from '../components/shared/SEO'

export default function HowItWorksPage() {
  const { lang = 'en' } = useOutletContext() ?? {}
  return (
    <>

    <SEO
  title={
    lang === 'bn'
      ? 'অগ্নিটক রেজিস্ট্রেশন | নিজস্ব আইপি ফোন নম্বর পাওয়ার উপায়'
      : 'AgniTalk Registration | How to Get Your IP Phone Number'
  }
  description={
    lang === 'bn'
      ? 'অগ্নিটক অ্যাপ ডাউনলোড, অ্যাকাউন্ট রেজিস্ট্রেশন, এনআইডি ভেরিফিকেশন, নিজস্ব ০৯৬০৬ ভার্চুয়াল নম্বর এবং রিচার্জ করার নিয়ম জানুন।'
      : 'Learn how to download AgniTalk, register your account, complete NID verification, get your own 09606 virtual phone number and start calling.'
  }
  path="/how-it-works"
/>
    
  
    <Page lang={lang}>
      <HowItWorks lang={lang} />
    </Page>

      </>
  )
}
