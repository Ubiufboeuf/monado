import type { PlayerLayout } from '@/types/playerTypes'
import type { Video } from '@/types/videoTypes'
import { navigate } from 'astro:transitions/client'
import type shaka from 'shaka-player'
import { create } from 'zustand'

interface PlayerStore {
  element: HTMLVideoElement | undefined
  setElement: (element: HTMLVideoElement | undefined) => void
  
  playerLayout: PlayerLayout
  setPlayerLayout: (playerLayout: PlayerLayout) => void

  metadata: Video | undefined
  setMetadata: (metadata: Video | undefined) => void

  isPlaying: boolean
  setIsPlaying: (isPlaying: boolean) => void

  inFullScreen: boolean
  setInFullScreen: (inFullScreen: boolean) => void

  areControlsVisible: boolean
  setAreControlsVisible: (areControlsVisible: boolean) => void

  currentTime: number | undefined
  setCurrentTime: (time: number | undefined) => void

  duration: number | undefined
  setDuration: (duration: number | undefined) => void

  volume: number
  setVolume: (volume: number) => void

  muted: boolean
  setMuted: (muted: boolean) => void

  player: shaka.Player | undefined
  setPlayer: (qualities: shaka.Player | undefined) => void

  resetPlayback: () => void

  firstRecomendation: string | undefined
  setFirstRecomendation: (firstRecomendation: string | undefined) => void

  playbackHistory: string[]
  playbackHistoryIndex: number
  
  navigateToNextVideo: () => void
  navigateToPrevVideo: () => void
}

export const usePlayerStore = create<PlayerStore>((set, get) => ({
  element: undefined,
  setElement: (element) => set({ element }),
  
  playerLayout: 'tv',
  setPlayerLayout: (playerLayout) => set({ playerLayout }),

  metadata: undefined,
  setMetadata (metadata) {
    const { playbackHistory, playbackHistoryIndex } = get()

    if (!metadata || playbackHistory[playbackHistoryIndex] === metadata.id) {
      set({ metadata })
      return
    }

    const history = [
      ...playbackHistory.slice(0, playbackHistoryIndex + 1),
      metadata.id
    ]

    set({
      metadata,
      playbackHistory: history,
      playbackHistoryIndex: history.length - 1
    })
  },

  isPlaying: false,
  setIsPlaying: (isPlaying) => set({ isPlaying }),

  inFullScreen: false,
  setInFullScreen: (inFullScreen) => set({ inFullScreen }),

  areControlsVisible: false,
  setAreControlsVisible: (areControlsVisible) => set({ areControlsVisible }),

  currentTime: undefined,
  setCurrentTime: (currentTime) => set({ currentTime }),

  duration: undefined,
  setDuration: (duration) => set({ duration }),
  
  volume: 1,
  setVolume: (volume) => set({ volume }),
  
  muted: false,
  setMuted: (muted) => set({ muted }),

  player: undefined,
  setPlayer: (player) => set({ player }),

  resetPlayback: () => set({
    element: undefined,
    player: undefined,
    metadata: undefined,
    duration: undefined,
    currentTime: 0,
    isPlaying: false,
    areControlsVisible: true,
    firstRecomendation: undefined
  }),

  firstRecomendation: undefined,
  setFirstRecomendation: (firstRecomendation) => set({ firstRecomendation }),

  playbackHistory: [],
  playbackHistoryIndex: -1,

  navigateToNextVideo () {
    const { playbackHistory, playbackHistoryIndex, firstRecomendation } = get()

    const index = playbackHistoryIndex + 1
    const id = playbackHistory[index]

    if (id) {
      set({ playbackHistoryIndex: index })
      navigate(`/watch?v=${id}`)
      return
    }

    if (firstRecomendation) {
      navigate(`/watch?v=${firstRecomendation}`)
    }
  },

  navigateToPrevVideo () {
    const { playbackHistory, playbackHistoryIndex } = get()
    const index = playbackHistoryIndex - 1
    const id = playbackHistory[index]

    if (!id) return

    set({ playbackHistoryIndex: index })
    navigate(`/watch?v=${id}`)
  }
}))
