/* eslint-disable react/no-unknown-property */
import { useRef } from 'preact/hooks'
import { Keybinds } from '../Keybinds'
import { backwardSeconds, backwardTime, forwardSeconds, forwardTime, moveToVideoFraction, toggleCinemaMode, toggleFullScreen, toggleMute, togglePlayState, volumeDown, volumeUp } from '@/lib/player/playerActions'
import { usePlayerStore } from '@/stores/usePlayerStore'
import { Controls } from './Controls'
import { Image } from '../ui/Image'
import { useLoadPlayer } from '@/hooks/useLoadPlayer'
import { PlayerBind } from './shared/PlayerBind'

export function Player () {
  const videoRef = useRef<HTMLVideoElement>(null)
  const metadata = usePlayerStore((state) => state.metadata)
  const volume = usePlayerStore((state) => state.volume)
  const muted = usePlayerStore((state) => state.muted)
  const setDuration = usePlayerStore((state) => state.setDuration)
  const setCurrentTime = usePlayerStore((state) => state.setCurrentTime)
  const navigateToNextVideo = usePlayerStore((state) => state.navigateToNextVideo)

  useLoadPlayer({ videoRef })

  return (
    <div class='relative z-0 h-full w-full desktop:tv:lg:rounded-xl overflow-hidden bg-black'>
      <div class='relative m-auto flex-1 max-w-full max-h-full aspect-video pointer-events-none select-none'>
        <Image src={metadata?.thumbnail} />
      </div>
      <video
        ref={videoRef}
        class='absolute left-1/2 top-1/2 -translate-1/2 z-1 h-full w-full aspect-video'
        onDurationChange={() => setDuration(videoRef.current?.duration)}
        onTimeUpdate={() => setCurrentTime(videoRef.current?.currentTime)}
        onEnded={navigateToNextVideo}
        volume={(volume ?? 1) ** 2}
        muted={muted}
      />
      <Controls />
      
      <PlayerBind keys='t' onBind={toggleCinemaMode} hidden />
      <PlayerBind keys='space' onBind={togglePlayState} hidden />
      <PlayerBind keys='f' onBind={toggleFullScreen} hidden />
      <PlayerBind keys='j' onBind={backwardSeconds(10)} hidden />
      <PlayerBind keys='k' onBind={togglePlayState} hidden />
      <PlayerBind keys='l' onBind={forwardSeconds(10)} hidden />
      <PlayerBind keys='arrowleft' onBind={backwardTime} hidden />
      <PlayerBind keys='arrowright' onBind={forwardTime} hidden />
      <PlayerBind keys='arrowup' onBind={() => volumeUp()} hidden />
      <PlayerBind keys='arrowdown' onBind={() => volumeDown()} hidden />
      <PlayerBind keys='m' onBind={toggleMute} hidden />

      <PlayerBind keys='1' onBind={moveToVideoFraction(1)} hidden />
      <PlayerBind keys='2' onBind={moveToVideoFraction(2)} hidden />
      <PlayerBind keys='3' onBind={moveToVideoFraction(3)} hidden />
      <PlayerBind keys='4' onBind={moveToVideoFraction(4)} hidden />
      <PlayerBind keys='5' onBind={moveToVideoFraction(5)} hidden />
      <PlayerBind keys='6' onBind={moveToVideoFraction(6)} hidden />
      <PlayerBind keys='7' onBind={moveToVideoFraction(7)} hidden />
      <PlayerBind keys='8' onBind={moveToVideoFraction(8)} hidden />
      <PlayerBind keys='9' onBind={moveToVideoFraction(9)} hidden />
      <PlayerBind keys='0' onBind={moveToVideoFraction(0)} hidden />
    </div>
  )
}
