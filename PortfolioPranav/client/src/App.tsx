import { useLayoutEffect } from 'react'
import type { ReactNode } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import PortfolioPage from './pages/PortfolioPage'
import AdminPage from './pages/AdminPage'

/** The public page is dark; the admin page keeps its light theme, including scrollbars and browser chrome. */
function Theme({ name, children }: { name: 'dark' | 'light'; children: ReactNode }) {
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = name
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', name === 'dark' ? '#070c0b' : '#ffffff')
  }, [name])
  return children
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Theme name="dark"><PortfolioPage /></Theme>} />
        <Route path="/admin" element={<Theme name="light"><AdminPage /></Theme>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
