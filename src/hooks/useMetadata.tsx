import { getMetadata } from '@/services/videos'
import { usePlayerStore } from '@/stores/usePlayerStore'
import { useEffect, useState } from 'preact/hooks'

export function useMetadata () {
  const metadata = usePlayerStore((state) => state.metadata)
  const setMetadata = usePlayerStore((state) => state.setMetadata)

  const [id, setId] = useState<string>()
  const [error, setError] = useState<unknown>()

  useEffect(() => {
    const url = new URL(location.href)
    setId(url.searchParams.get('v') ?? undefined)
  }, [])
  
  useEffect(() => {
    if (!id) return

    let cancelled = false

    setError(undefined)
    setMetadata(undefined)

    getMetadata(id)
      .then((metadata) => {
        if (cancelled) return
        if (!metadata) throw new Error('No se pudieron obtener los metadatos')

        setMetadata(metadata)
      })
      .catch((err) => {
        if (!cancelled) setError(err)
      })

    return () => {
      cancelled = true
    }
  }, [id])

  return { metadata, error }
}
