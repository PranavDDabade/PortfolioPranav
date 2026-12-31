import { useEffect, useState } from 'react'
import Portfolio from '../components/Portfolio'
import { fallbackPortfolio } from '../data/fallbackPortfolio'
import { fetchPortfolio } from '../lib/api'
import type { PortfolioData } from '../types/portfolio'

export default function PortfolioPage() {
  const [data, setData] = useState<PortfolioData>(fallbackPortfolio)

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

  return <Portfolio data={data} />
}
