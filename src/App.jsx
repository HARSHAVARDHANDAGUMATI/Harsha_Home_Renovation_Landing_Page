import { useEffect, useState } from 'react'
import { Toaster } from 'react-hot-toast'
import Home from './pages/Home'
import ErrorBoundary from './components/common/ErrorBoundary'
import Loader from './components/common/Loader'
import ScrollToTop from './components/layout/ScrollToTop'
import FloatingButton from './components/ui/FloatingButton'
import { ThemeProvider } from './context/ThemeContext'
import './App.css'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1000)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <ThemeProvider>
      <ErrorBoundary>
        {loading ? <Loader /> : <Home />}
        <ScrollToTop />
        <FloatingButton />
        <Toaster position="top-right" toastOptions={{ duration: 3500 }} />
      </ErrorBoundary>
    </ThemeProvider>
  )
}

export default App
