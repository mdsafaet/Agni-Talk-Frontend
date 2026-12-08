import { useOutletContext } from 'react-router-dom'
import Page from '../components/shared/Page'
import Blog from '../components/blog/Blog'

import SEO from './../components/shared/SEO';

export default function BlogPage() {
  const { lang = 'en' } = useOutletContext() ?? {}
  return ( 
<>  
    <SEO
     title="AgniTalk Blog | Calling Guides & App Help" description="Read AgniTalk guides covering app downloads, registration, calling rates, recharge and support." path="/blog" />

    <Page lang={lang}>
      <Blog lang={lang} />
    </Page>
</>
    
  )
}
