import { getVideos } from '@/services/videos'
import type { Video } from '@/types/videoTypes'
import { useEffect, useState } from 'preact/hooks'

interface Props {
  id?: string
}

export function useRecomendations ({ id }: Props = {}) {
  const [isReady, setIsReady] = useState(false)
  const [videos, setVideos] = useState<Video[]>([])
  const [error, setError] = useState()
  const [cursor, setCursor] = useState<string>()

  async function next (cursor?: string) {
    return getVideos({ cursor, id })
      .then((result) => {
        if (!result) throw new Error('No se pudo conectar con el servidor')

        const { videos, cursor } = result
        
        setVideos(current => [...current, ...videos])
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

  return { isReady, videos, error, cursor, next: () => next(cursor) }
}
