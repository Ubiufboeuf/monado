import { getSearchResults } from '@/services/searchVideos'
import type { Video } from '@/types/videoTypes'
import { useEffect, useState } from 'preact/hooks'

interface Props {
  query: string
}

export function useSearchVideos ({ query }: Props) {
  const [isReady, setIsReady] = useState(false)
  const [results, setResults] = useState<Video[]>([])
  const [error, setError] = useState()
  const [cursor, setCursor] = useState<string>()

  async function next (cursor?: string) {
    return getSearchResults({ cursor, query })
      .then((result) => {
        if (!result) throw new Error('No se pudo conectar con el servidor')

        const { videos, cursor } = result
        
        setResults(current => [...current, ...videos])
        setCursor(cursor)
      })
      .catch((err) => {
        console.error(err)
        throw err ?? 'Error no capturado'
      })
  }
  
  useEffect(() => {
    next()
      .catch((err) => setError(err))
      .finally(() => setIsReady(true))
  }, [])

  return { isReady, results, error, cursor, next: () => next(cursor) }
}
