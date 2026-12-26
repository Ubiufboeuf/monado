import { getManifest } from '@/lib/api'
import { useEffect, useRef } from 'preact/hooks'
import shaka from 'shaka-player'
import { Keybinds } from '../Keybinds'
import { backwardSeconds, backwardTime, debouncedHideControls, forwardSeconds, forwardTime, moveToVideoFraction, play, toggleCinemaMode, toggleFullScreen, togglePlayState } from '@/lib/player/playerActions'
import { usePlayerStore } from '@/stores/usePlayerStore'
import { Controls } from './Controls'
import { useMetadata } from '@/hooks/useMetadata'
import { AUTO_PLAY } from '@/constants/player'
import { Image } from '../ui/Image'
import { navigate } from 'astro:transitions/client'

interface Props {
  id: string
}

export function Player ({ id }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const player = usePlayerStore((state) => state.player)
  const metadata = usePlayerStore((state) => state.metadata)
  const firstRecomendation = usePlayerStore((state) => state.firstRecomendation)
  const setElement = usePlayerStore((state) => state.setElement)
  const setDuration = usePlayerStore((state) => state.setDuration)
  const setCurrentTime = usePlayerStore((state) => state.setCurrentTime)
  const setPlayer = usePlayerStore((state) => state.setPlayer)

  useMetadata(id)

  function navigateToNextVideo () {
    if (!firstRecomendation || firstRecomendation === id) return
    navigate(`/watch?v=${firstRecomendation}`)
  }

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    shaka.polyfill.installAll()

    if (!shaka.Player.isBrowserSupported()) {
      console.error('Navegador no compatible')
      return
    }

    const instance = new shaka.Player()
    let cancelled = false

    setElement(video)

    instance.attach(video)
      .then(() => {
        if (!cancelled) setPlayer(instance)
      })
      .catch(console.error)

    return () => {
      cancelled = true
      debouncedHideControls.cancel()
      usePlayerStore.getState().resetPlayback()
      void instance.destroy()
    }
  }, [])

  useEffect(() => {
    if (!player) return

    let cancelled = false

    async function load () {
      await player!.load(getManifest(id))

      if (!cancelled && AUTO_PLAY) await play()
    }

    load().catch(error => {
      if (!cancelled) console.error(error)
    })

    return () => {
      cancelled = true
    }
  }, [id, player])
  
  useEffect(() => {
    if (!metadata) return

    const title = metadata.title ?? 'unknown_title'
    const artist = metadata.creator.name ?? 'unknown_artist'
    const src = metadata.thumbnail ?? 'unknown_thumbnail'

    navigator.mediaSession.metadata = new MediaMetadata({
      title,
      artist,
      artwork: [
        {
          src,
          sizes: '512x512',
          type: 'image/jpeg'
        }
      ]
    })
  }, [metadata])

  return (
    <div class='relative z-0 h-full w-full desktop:tv:lg:rounded-xl overflow-hidden bg-black'>
      <div class='relative m-auto flex-1 max-w-full max-h-full aspect-video pointer-events-none select-none'>
        <Image src={metadata?.thumbnail} class='' />
      </div>
      <video
        ref={videoRef}
        class='absolute left-1/2 top-1/2 -translate-1/2 z-1 h-full w-full aspect-video'
        onDurationChange={() => setDuration(videoRef.current?.duration)}
        onTimeUpdate={() => setCurrentTime(videoRef.current?.currentTime)}
        onEnded={navigateToNextVideo}
      />
      <Controls />
      
      <Keybinds keys='t' onBind={toggleCinemaMode} hidden />
      <Keybinds keys='space' onBind={togglePlayState} hidden />
      <Keybinds keys='f' onBind={toggleFullScreen} hidden />
      <Keybinds keys='j' onBind={backwardSeconds(10)} hidden />
      <Keybinds keys='k' onBind={togglePlayState} hidden />
      <Keybinds keys='l' onBind={forwardSeconds(10)} hidden />
      <Keybinds keys='arrowleft' onBind={backwardTime} hidden />
      <Keybinds keys='arrowright' onBind={forwardTime} hidden />

      <Keybinds keys='1' onBind={moveToVideoFraction(1)} hidden />
      <Keybinds keys='2' onBind={moveToVideoFraction(2)} hidden />
      <Keybinds keys='3' onBind={moveToVideoFraction(3)} hidden />
      <Keybinds keys='4' onBind={moveToVideoFraction(4)} hidden />
      <Keybinds keys='5' onBind={moveToVideoFraction(5)} hidden />
      <Keybinds keys='6' onBind={moveToVideoFraction(6)} hidden />
      <Keybinds keys='7' onBind={moveToVideoFraction(7)} hidden />
      <Keybinds keys='8' onBind={moveToVideoFraction(8)} hidden />
      <Keybinds keys='9' onBind={moveToVideoFraction(9)} hidden />
      <Keybinds keys='0' onBind={moveToVideoFraction(0)} hidden />
    </div>
  )
}
