import { useOutletContext } from 'react-router-dom'
import Page from '../components/shared/Page'
import Security from '../components/security/Security'
import SEO from '../components/shared/SEO'

export default function SecurityPage() {
  const { lang = 'en' } = useOutletContext() ?? {}
  return (
    <>

    <SEO
  title={
    lang === 'bn'
      ? 'অগ্নিটক নিরাপত্তা | নিরাপদ ইন্টারনেট কলিং অ্যাপ'
      : 'AgniTalk Security | Secure Calling App Bangladesh'
  }
  description={
    lang === 'bn'
      ? 'অগ্নিটকের নিরাপদ আইপি কলিং, TLS এনক্রিপশন, EC পরিচয় যাচাইকরণ এবং ব্যক্তিগত তথ্যের সুরক্ষা সম্পর্কে জানুন।'
      : 'Learn about AgniTalk secure communication, TLS encryption, EC identity verification and IP phone privacy features.'
  }
  path="/security"
/>
    
    
    
    <Page lang={lang}>
      <Security lang={lang} />
    </Page>

    </>
  )
}
