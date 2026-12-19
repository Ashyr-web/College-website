import { useEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Academics from './pages/Academics'
import Portal from './pages/Portal'
import { SitePage } from './pages/SitePages'
import DownloadPrompt from './components/DownloadPrompt'
import './App.css'

function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'

  useEffect(() => {
    const hash = window.location.hash
    if (hash) {
      window.setTimeout(() => document.querySelector(hash)?.scrollIntoView(), 100)
      return
    }
    window.scrollTo(0, 0)
  }, [path])

  const isPortal = path.startsWith('/portal')
  let page
  if (path === '/') page = <Home />
  else if (path === '/academics') page = <Academics />
  else if (path === '/portal' || isPortal) page = <Portal path={path} />
  else page = <SitePage path={path} />

  return (
    <div className="app-shell">
      <Header portal={isPortal} />
      {page}
      <Footer />
      <DownloadPrompt path={path} />
    </div>
  )
}

export default App
