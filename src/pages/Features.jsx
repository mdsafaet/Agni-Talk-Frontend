import { useOutletContext } from 'react-router-dom'
import Page from '../components/shared/Page'
import Features from '../components/features/Features'
import SEO from '../components/shared/SEO'

export default function FeaturesPage() {
  const { lang = 'en' } = useOutletContext() ?? {}
  return (
    <>
     <SEO
  title={
    lang === 'bn'
      ? 'অগ্নিটক ফিচার | ভয়েস কল, ভিডিও কল ও কম ডাটায় যোগাযোগ'
      : 'AgniTalk Features | HD Voice, Video & Low Data Calling'
  }
  description={
    lang === 'bn'
      ? 'অগ্নিটকের এইচডি ভয়েস ও ভিডিও কল, ইনস্ট্যান্ট মেসেজিং, নিজস্ব ভার্চুয়াল ফোন নম্বর এবং কম ডাটায় কল করার সুবিধাগুলো জানুন।'
      : 'Explore AgniTalk features including HD voice calling, video calls, instant messaging, virtual phone numbers and low-data calling.'
  }
  path="/features"
/>
    <Page lang={lang}>
      <Features lang={lang} />
    </Page>

    </>
  )
}
