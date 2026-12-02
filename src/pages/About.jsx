import { useOutletContext } from 'react-router-dom'
import Page from '../components/shared/Page'
import Corporate from '../components/about/Corporate'
import SEO from '../components/shared/SEO'

export default function AboutPage() {
  const { lang = 'en' } = useOutletContext() ?? {}
  return (


    <>  

    <SEO
  title="About AgniTalk | Agni Systems PLC"
  description="Learn about AgniTalk and Agni Systems PLC, the company behind the calling service."
  path="/about"
  image="/images/30-years-cpc.jpg"
/>
    

    <Page lang={lang}>
      <Corporate lang={lang} />
    </Page>

        </>
  )
}
