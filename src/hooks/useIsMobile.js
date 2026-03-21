import { useEffect, useState } from 'react'

export const useIsMobile = (maxWidth = 640) => {
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined') {
      return false
    }

    return window.matchMedia(`(max-width: ${maxWidth}px)`).matches
  })

  useEffect(() => {
    const mediaQuery = window.matchMedia(`(max-width: ${maxWidth}px)`)

    const handleChange = (event) => {
      setIsMobile(event.matches)
    }

    queueMicrotask(() => {
      setIsMobile(mediaQuery.matches)
    })

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange)

      return () => mediaQuery.removeEventListener('change', handleChange)
    }

    mediaQuery.addListener(handleChange)

    return () => mediaQuery.removeListener(handleChange)
  }, [maxWidth])

  return isMobile
}
