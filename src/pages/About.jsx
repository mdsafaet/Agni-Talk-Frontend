import { useOutletContext } from 'react-router-dom'
import Page from '../components/shared/Page'
import Corporate from '../components/about/Corporate'
import SEO from '../components/shared/SEO'

export default function AboutPage() {
  const { lang = 'en' } = useOutletContext() ?? {}
  return (


    <>  

<SEO
  title={
    lang === 'bn'
      ? 'অগ্নিটক সম্পর্কে | অগ্নি সিস্টেমস পিএলসির আইপি টেলিফোনি সেবা'
      : 'About AgniTalk | IP Telephony by Agni Systems PLC'
  }
  description={
    lang === 'bn'
      ? 'অগ্নি সিস্টেমস পিএলসির অগ্নিটক অ্যাপ সম্পর্কে জানুন। বাংলাদেশের জন্য তৈরি সাশ্রয়ী ইন্টারনেট কলিং ও আইপি টেলিফোনি সেবা।'
      : 'Discover AgniTalk by Agni Systems PLC, an IP telephony and affordable internet calling app designed for communication in Bangladesh.'
  }
  path="/about"
  image="/images/30-years-cpc.jpg"
/>
    

    <Page lang={lang}>
      <Corporate lang={lang} />
    </Page>

        </>
  )
}
