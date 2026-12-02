import { useOutletContext } from 'react-router-dom'
import Page from '../components/shared/Page'
import Rates from '../components/rates/Rates'
import SEO from '../components/shared/SEO'

export default function RatesPage() {
  const { lang = 'en' } = useOutletContext() ?? {}
  return (
    <>
    <SEO
  title="Calling Rates | AgniTalk"
  description="Check AgniTalk calling rates by destination, country prefix and price per minute."
  path="/rates"
/>
    
    <Page lang={lang}>
      <Rates lang={lang} />
    </Page>

    </>
  )
}
