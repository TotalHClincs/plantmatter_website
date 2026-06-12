import { Navigation } from '@/components/layout/Navigation'
import { Footer } from '@/components/layout/Footer'
import { ScrollProgress } from '@/components/layout/ScrollProgress'
import { Home } from '@/pages/Home'
import { Wholesale } from '@/pages/Wholesale'
import { Process } from '@/pages/Process'
import { useRoute } from '@/hooks/useRoute'

function App() {
  const path = useRoute()

  let page
  let route
  if (path === '/wholesale' || path.startsWith('/wholesale/')) {
    page = <Wholesale />
    route = 'wholesale'
  } else if (path === '/process' || path.startsWith('/process/')) {
    page = <Process />
    route = 'process'
  } else {
    page = <Home />
    route = 'home'
  }

  return (
    <>
      <a href="#main" className="skip-to-content">
        Skip to content
      </a>

      <Navigation route={route} />
      <ScrollProgress />

      <main id="main">{page}</main>

      <Footer />

      {/* Noise texture overlay */}
      <div className="noise-overlay" />
    </>
  )
}

export default App
