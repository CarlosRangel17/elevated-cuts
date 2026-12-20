import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { loadLiveShopData, localLiveShopData, type LiveShopData } from '../lib/liveShopData'

const LiveShopContext = createContext<LiveShopData | null>(null)

export function useLiveShop(): LiveShopData {
  const value = useContext(LiveShopContext)
  if (!value) throw new Error('useLiveShop must be used within LiveShopProvider')
  return value
}

export default function LiveShopProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<LiveShopData>(localLiveShopData)

  useEffect(() => {
    const controller = new AbortController()
    loadLiveShopData(controller.signal).then(next => {
      if (!controller.signal.aborted) setData(next)
    })
    return () => controller.abort()
  }, [])

  const value = useMemo(() => data, [data])
  return <LiveShopContext.Provider value={value}>{children}</LiveShopContext.Provider>
}
