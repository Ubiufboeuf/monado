import { useEffect } from 'preact/hooks'
import { usePlayerStore } from '@/stores/usePlayerStore'
import { togglePlayState, seekTo, seekBy } from '@/lib/player/playerActions'
import { limit } from '@/lib/utils'

type PlayerState = ReturnType<typeof usePlayerStore.getState>

const SEEK_OFFSET = 10

function setPlaying (playing: boolean) {
  if (usePlayerStore.getState().isPlaying !== playing) {
    togglePlayState()
  }
}

function seek (position: number) {
  const { duration } = usePlayerStore.getState()

  if (!duration || !Number.isFinite(duration)) return
  if (!Number.isFinite(position)) return

  seekTo(limit(0, position, duration))
}

function syncMetadata (session: MediaSession, { metadata }: PlayerState) {
  session.metadata = metadata
    ? new MediaMetadata({
      title: metadata.title,
      artist: metadata.creator.name,
      artwork: metadata.thumbnail
        ? [{ src: metadata.thumbnail }]
        : []
    })
    : null
}

function syncPlayback (session: MediaSession, state: PlayerState) {
  const { metadata, isPlaying } = state

  session.playbackState = !metadata
    ? 'none'
    : isPlaying ? 'playing' : 'paused'
}

function syncPosition (session: MediaSession, state: PlayerState) {
  const { metadata, duration = 0, currentTime = 0 } = state

  if (!metadata || !Number.isFinite(duration) || duration <= 0 || !Number.isFinite(currentTime)) {
    session.setPositionState()
    return
  }

  session.setPositionState({
    duration,
    position: Math.max(0, Math.min(currentTime, duration)),
    playbackRate: 1
  })
}

function registerActions (session: MediaSession) {
  const actions: [MediaSessionAction, MediaSessionActionHandler][] = [
    ['play', () => setPlaying(true)],
    ['pause', () => setPlaying(false)],

    ['stop', () => {
      setPlaying(false)
      seek(0)
    }],

    ['seekto', ({ seekTime }) => {
      if (seekTime !== undefined) seek(seekTime)
    }],

    ['seekforward', ({ seekOffset }) => {
      seekBy(seekOffset ?? SEEK_OFFSET)
    }],

    ['seekbackward', ({ seekOffset }) => {
      seekBy(-(seekOffset ?? SEEK_OFFSET))
    }],

    ['nexttrack', () => usePlayerStore.getState().navigateToNextVideo()],
    ['previoustrack', () => usePlayerStore.getState().navigateToPrevVideo()]
  ]

  const registered: MediaSessionAction[] = []

  for (const [action, handler] of actions) {
    try {
      session.setActionHandler(action, handler)
      registered.push(action)
    } catch {
      // Action not supported by the browser
    }
  }

  return () => {
    for (const action of registered) {
      session.setActionHandler(action, null)
    }
  }
}

export function useMediaSession () {
  useEffect(() => {
    if (!('mediaSession' in navigator)) return

    const session = navigator.mediaSession
    const initialState = usePlayerStore.getState()

    syncMetadata(session, initialState)
    syncPlayback(session, initialState)
    syncPosition(session, initialState)

    const unregisterActions = registerActions(session)

    const unsubscribe = usePlayerStore.subscribe((state, previous) => {
      const metadataChanged = state.metadata !== previous.metadata
      const playbackChanged = state.isPlaying !== previous.isPlaying

      if (metadataChanged) {
        syncMetadata(session, state)
      }

      if (metadataChanged || playbackChanged) {
        syncPlayback(session, state)
      }

      if (metadataChanged || playbackChanged || state.duration !== previous.duration || state.currentTime !== previous.currentTime) {
        syncPosition(session, state)
      }
    })

    return () => {
      unsubscribe()
      unregisterActions()

      session.metadata = null
      session.playbackState = 'none'
      session.setPositionState()
    }
  }, [])
}
