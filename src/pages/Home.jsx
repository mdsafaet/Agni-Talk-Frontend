import { useOutletContext } from 'react-router-dom'

import Page from '../components/shared/Page'
import Hero from '../components/home/Hero'
import DownloadBar from '../components/home/DownloadBar'
import Benefits from '../components/home/Benefits'
import FinalCTA from '../components/shared/FinalCTA'
import Packages from '../components/packages/Packages'
import RatesPreview from '../components/rates/RatesPreview'

import SEO from './../components/shared/SEO';


const Home = () => {
  const { lang = 'en' } = useOutletContext() ?? {}

  return (
    <>     
<SEO
  title={
    lang === 'bn'
      ? 'অগ্নিটক | বাংলাদেশে কম খরচে ইন্টারনেট কলিং অ্যাপ'
      : 'AgniTalk | Internet Calling & IP Phone App Bangladesh'
  }
  description={
    lang === 'bn'
      ? 'অগ্নিটক অ্যাপের মাধ্যমে কম খরচে কল করুন। পান নিজস্ব ০৯৬০৬ ভার্চুয়াল নম্বর, এইচডি ভয়েস ও ভিডিও কল এবং কম ডাটায় যোগাযোগের সুবিধা।'
      : 'AgniTalk is an affordable internet calling app in Bangladesh. Get your own 09606 virtual number, HD voice calls and video calls.'
  }
  path="/"
    image="/images/phones-register-call.webp"
/>

     

    
    <Page lang={lang}>
      <Hero lang={lang} />
      <DownloadBar lang={lang} />
      <Benefits lang={lang} />
      <RatesPreview lang={lang} />
      <Packages lang={lang} />
      <FinalCTA lang={lang} />
    </Page>
    </>
  )
}

export default Home