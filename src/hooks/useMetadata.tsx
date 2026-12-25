import { getMetadata } from '@/services/videos'
import { usePlayerStore } from '@/stores/usePlayerStore'
import { useEffect, useState } from 'preact/hooks'

export function useMetadata (id: string | undefined) {
  const metadata = usePlayerStore((state) => state.metadata)
  const setMetadata = usePlayerStore((state) => state.setMetadata)

  const [isReady, setIsReady] = useState(false)
  const [error, setError] = useState<unknown>()

  useEffect(() => {
    if (!id) return

    let cancelled = false

    setIsReady(false)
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
      .finally(() => {
        if (!cancelled) setIsReady(true)
      })

    return () => {
      cancelled = true
    }
  }, [id])

  return { isReady, metadata, error }
}
