import { useEffect, useState } from 'react'

function getPath() {
  if (typeof window === 'undefined') return '/'
  return window.location.pathname
}

export function useRoute() {
  const [path, setPath] = useState(getPath)

  useEffect(() => {
    const update = () => setPath(getPath())
    window.addEventListener('popstate', update)
    window.addEventListener('route-change', update)
    return () => {
      window.removeEventListener('popstate', update)
      window.removeEventListener('route-change', update)
    }
  }, [])

  return path
}

export function navigate(to) {
  if (typeof window === 'undefined') return
  if (window.location.pathname === to) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  window.history.pushState({}, '', to)
  window.dispatchEvent(new Event('route-change'))
  window.scrollTo({ top: 0, behavior: 'instant' })
}
