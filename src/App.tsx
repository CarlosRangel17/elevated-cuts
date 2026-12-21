import LandingPage from './pages/LandingPage'
import LiveShopProvider from './live/LiveShopProvider'
import ThemeProvider from './theme/ThemeProvider'

export default function App() {
  return (
    <ThemeProvider>
      <LiveShopProvider>
        <div className="min-h-screen bg-canvas font-sans text-ink">
          <LandingPage />
        </div>
      </LiveShopProvider>
    </ThemeProvider>
  )
}
