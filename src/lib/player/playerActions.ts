import { usePlayerStore } from '@/stores/usePlayerStore'
import { debounce } from '../time'
import { TIME_TO_HIDE_CONTROLS } from '@/constants/player'
import { limit } from '../utils'

export function toggleCinemaMode () {
  const { playerLayout, setPlayerLayout } = usePlayerStore.getState()
  const newState = playerLayout === 'cinema' ? 'tv' : 'cinema'
  setPlayerLayout(newState)
  document.documentElement.setAttribute('data-player-layout', newState)
}

export async function play () {
  const { element, setIsPlaying } = usePlayerStore.getState()
  if (!element) return

  await element.play()
  setIsPlaying(!element.paused)
}

export function pause () {
  const { element, setIsPlaying } = usePlayerStore.getState()
  if (!element) return

  element.pause()
  setIsPlaying(!element.paused)
}

export async function togglePlayState () {
  const { element } = usePlayerStore.getState()
  if (!element) return

  if (element.paused) {
    await play()
  } else {
    pause()
  }
}

export async function toggleFullScreen () {
  const { element, setInFullScreen } = usePlayerStore.getState()
  
  const inFullScreen = Boolean(document.fullscreenElement)
  try {
    if (inFullScreen) await document.exitFullscreen()
    else element?.requestFullscreen()
  } catch {/* empty */}

  const isNowInFullScreen = Boolean(document.fullscreenElement)
  setInFullScreen(isNowInFullScreen)
}

export function seekTo (time: number) {
  const { element } = usePlayerStore.getState()
  if (!element) return

  element.currentTime = time
}

export function seekBy (seconds: number) {
  const { element } = usePlayerStore.getState()
  if (!element) return

  seekTo(element.currentTime + seconds)
}

export const backwardSeconds = (seconds = 5) => () => seekBy(-seconds)
export const forwardSeconds = (seconds = 5) => () => seekBy(seconds)

export const backwardTime = backwardSeconds()
export const forwardTime = forwardSeconds()

export function showControls () {
  debouncedHideControls.cancel()
  
  const { setAreControlsVisible } = usePlayerStore.getState()
  setAreControlsVisible(true)
}

export function hideControls () {
  const { setAreControlsVisible } = usePlayerStore.getState()
  setAreControlsVisible(false)
}

export const debouncedHideControls = debounce(hideControls, TIME_TO_HIDE_CONTROLS)

export function showControlsAndScheduleHide () {
  showControls()
  debouncedHideControls()
}

export function toggleControlsVisibility () {
  const { areControlsVisible } = usePlayerStore.getState()
  if (areControlsVisible) {
    hideControls()
    return
  }

  showControlsAndScheduleHide()
}

export function togglePictureInPicture () {
  const { element } = usePlayerStore.getState()
  if (document.pictureInPictureElement) document.exitPictureInPicture()
  else element?.requestPictureInPicture()
}

export const moveToVideoFraction = (fraction: number) => () => {
  const { element } = usePlayerStore.getState()
  if (!element) return
  const part = element.duration / 10 * fraction
  element.currentTime = part
}

export function mute () {
  const { setMuted } = usePlayerStore.getState()
  setMuted(true)
}

export function unmute () {
  const { setMuted } = usePlayerStore.getState()
  setMuted(false)
}

export function toggleMute () {
  const { muted } = usePlayerStore.getState()
  if (muted) unmute()
  else mute()
}

export function volumeUp (amount: number = 0.05) {
  const { volume, setVolume } = usePlayerStore.getState()
  setVolume(limit(0, volume + amount, 1))
}

export function volumeDown (amount: number = -0.05) {
  const { volume, setVolume } = usePlayerStore.getState()
  setVolume(limit(0, volume + amount, 1))
}
