import { useOutletContext } from 'react-router-dom'
import Page from '../components/shared/Page'
import FinalCTA from '../components/shared/FinalCTA'
import SEO from '../components/shared/SEO'

export default function DownloadPage() {
  const { lang = 'en' } = useOutletContext() ?? {}
  return (
    <>
<SEO
  title={
    lang === 'bn'
      ? 'অগ্নিটক অ্যাপ ডাউনলোড | অ্যান্ড্রয়েড ও আইফোন'
      : 'AgniTalk App Download | Android & iPhone'
  }
  description={
    lang === 'bn'
      ? 'গুগল প্লে স্টোর ও অ্যাপ স্টোর থেকে অফিসিয়াল অগ্নিটক অ্যাপ ডাউনলোড করুন। নিজস্ব আইপি ফোন নম্বর পান এবং কম খরচে ইন্টারনেট দিয়ে কল করুন।'
      : 'Download the official AgniTalk calling app for Android and iOS. Get your own virtual phone number and enjoy affordable internet calling.'
  }
  path="/download"
/>

    <Page lang={lang}>
      <FinalCTA lang={lang} />
    </Page>
    </>
  )
}
