import { getVideos } from '@/services/videos'
import { usePlayerStore } from '@/stores/usePlayerStore'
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
  const setFirstRecomendation = usePlayerStore((state) => state.setFirstRecomendation)
  
  async function next (cursor?: string) {
    return getVideos({ cursor, id })
      .then((result) => {
        if (!result) throw new Error('No se pudo conectar con el servidor')

        const { videos, cursor: nextCursor } = result
        
        setCursor(nextCursor)
        setVideos(current => [...current, ...videos])

        if (id && !cursor) {
          // Se comprueba el id porque el hook se usa también en home
          setFirstRecomendation(videos[0]?.id)
        }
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
