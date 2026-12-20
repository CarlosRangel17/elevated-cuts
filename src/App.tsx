import { useState } from 'react'
import LandingPage from './pages/LandingPage'
import BookingFlow from './pages/BookingFlow'
import LiveShopProvider from './live/LiveShopProvider'
import ThemeProvider from './theme/ThemeProvider'

export type PageView = 'landing' | 'booking'

function AppShell() {
  const [page, setPage] = useState<PageView>('landing')
  const [presetStylist, setPresetStylist] = useState<string | undefined>()

  const openBooking = (stylistId?: string) => {
    setPresetStylist(stylistId)
    setPage('booking')
    window.scrollTo(0, 0)
  }

  const closeBooking = () => {
    setPage('landing')
    window.scrollTo(0, 0)
  }

  return (
    <div className="min-h-screen bg-canvas font-sans text-ink">
      {page === 'landing' ? (
        <LandingPage onBook={openBooking} />
      ) : (
        <BookingFlow onBack={closeBooking} initialStylistId={presetStylist} />
      )}
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <LiveShopProvider>
        <AppShell />
      </LiveShopProvider>
    </ThemeProvider>
  )
}
