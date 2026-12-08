import { useOutletContext } from 'react-router-dom'
import Page from '../components/shared/Page'
import Packages from '../components/packages/Packages'
import SEO from '../components/shared/SEO'

export default function PackagesPage() {
  const { lang = 'en' } = useOutletContext() ?? {}
  return (

    <>
    
<SEO
  title={
    lang === 'bn'
      ? 'অগ্নিটক কলিং প্যাকেজ | সাশ্রয়ী মিনিট প্যাক'
      : 'AgniTalk Calling Packages | Affordable Minute Packs'
  }
  description={
    lang === 'bn'
      ? 'অগ্নিটকের সাশ্রয়ী কলিং প্যাকেজ, মিনিট প্যাক, রিচার্জ মূল্য এবং মেয়াদ সম্পর্কে জানুন। আপনার প্রয়োজন অনুযায়ী কলিং প্যাকেজ বেছে নিন।'
      : 'Explore affordable AgniTalk calling packages, voice minutes, recharge options, prices and package validity in Bangladesh.'
  }
  path="/packages"
/>
    <Page lang={lang}>
      <Packages lang={lang} />
    </Page>

    </>
  )
}
