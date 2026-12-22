import { useEffect, useState } from 'react'
import Portfolio from '../components/Portfolio'
import ContactModal from '../components/ContactModal'
import { fallbackPortfolio } from '../data/fallbackPortfolio'
import { fetchPortfolio } from '../lib/api'
import type { PortfolioData } from '../types/portfolio'

export default function PortfolioPage() {
  const [data, setData] = useState<PortfolioData>(fallbackPortfolio)
  const [contactOpen, setContactOpen] = useState(false)

  useEffect(() => {
    let active = true
    fetchPortfolio()
      .then((res) => {
        if (active && res?.profile) setData(res)
      })
      .catch(() => {
        // Keep fallback portfolio content if backend is offline
      })
    return () => {
      active = false
    }
  }, [])

  return (
    <>
      <Portfolio data={data} onOpenContact={() => setContactOpen(true)} />
      <ContactModal
        open={contactOpen}
        email={data.profile.email}
        onClose={() => setContactOpen(false)}
      />
    </>
  )
}
