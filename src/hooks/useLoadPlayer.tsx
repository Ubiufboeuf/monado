import type { RefObject } from 'preact'
import { useEffect, useRef, useState } from 'preact/hooks'
import type Shaka from 'shaka-player'
import { createPlayer, destroyPlayer, initPlayer } from '@/services/player'
import { usePlayerStore } from '@/stores/usePlayerStore'
import { getManifest } from '@/lib/api'
import { AUTO_PLAY } from '@/constants/player'
import { play } from '@/lib/player/playerActions'
import { useMediaSession } from './useMediaSession'

interface Props {
  videoRef: RefObject<HTMLVideoElement>
}

export function useLoadPlayer ({ videoRef }: Props) {
  const [shaka, setShaka] = useState<typeof Shaka>()
  const playerRef = useRef<Shaka.Player>()
  const metadata = usePlayerStore((state) => state.metadata)

  useMediaSession()
  
  useEffect(() => {
    import('shaka-player')
      .then(({ default: shaka }) => setShaka(shaka))
      .catch(console.error)

    return () => destroyPlayer(playerRef.current)
  }, [])
  
  useEffect(() => {
    if (!shaka || !metadata?.id || !videoRef.current) return

    const video = videoRef.current
    const id = metadata.id
    let cancelled = false

    async function load () {
      await destroyPlayer(playerRef.current)
      if (cancelled) return

      const player = createPlayer(shaka!)
      playerRef.current = player

      await initPlayer(player, video)
      if (cancelled) return

      await player.load(getManifest(id))
      if (cancelled) return

      if (AUTO_PLAY) await play()
    }

    load().catch(error => {
      if (!cancelled) console.error(error)
    })

    return () => {
      cancelled = true
    }
  }, [shaka, metadata?.id])
}
