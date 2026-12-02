import { useOutletContext } from 'react-router-dom'
import Page from '../components/shared/Page'
import Packages from '../components/packages/Packages'
import SEO from '../components/shared/SEO'

export default function PackagesPage() {
  const { lang = 'en' } = useOutletContext() ?? {}
  return (

    <>
    
    <SEO
  title="Voice Packages | AgniTalk"
  description="Compare AgniTalk voice packages, prices, included minutes and validity. Choose a package for your calling needs."
  path="/packages"
  image="/images/campaign.webp"
/>
    <Page lang={lang}>
      <Packages lang={lang} />
    </Page>

    </>
  )
}
