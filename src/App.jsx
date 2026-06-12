import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import About from './pages/About'
import AITools from './pages/AITools'
import Home from './pages/Home'
import StarterKit from './pages/StarterKit'

const pageTitles = {
  '/': 'NextCampus — AI Tools, Side Hustles & Productivity for Students',
  '/starter-kit': 'Free Student AI Starter Kit — NextCampus',
  '/ai-tools': 'Best AI Tools for Students — NextCampus',
  '/about': 'About NextCampus — Learn. Earn. Grow.',
}

function PageTitle() {
  const { pathname } = useLocation()

  useEffect(() => {
    document.title = pageTitles[pathname] ?? 'NextCampus — Learn. Earn. Grow.'
  }, [pathname])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col">
        <PageTitle />
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ai-tools" element={<AITools />} />
            <Route path="/starter-kit" element={<StarterKit />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
