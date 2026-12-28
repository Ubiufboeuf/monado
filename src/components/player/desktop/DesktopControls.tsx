import { hideControls, pause, play, seekTo, showControls, showControlsAndScheduleHide, toggleCinemaMode, toggleFullScreen, togglePictureInPicture, togglePlayState } from '@/lib/player/playerActions'
import { usePlayerStore } from '@/stores/usePlayerStore'
import { useEffect, useRef, useState } from 'preact/hooks'
import { Button } from '../shared/Button'
import { IconChat, IconCinema, IconFullScreen, IconNext, IconMiniPlayer, IconPlayState, IconResolution, IconSettings, IconSubtitles } from '@/components/ui/Icons'
import { QualityPanel } from './QualityPanel'
import { Slider } from '@/components/ui/Slider'
import { TimeControl } from '../shared/TimeControl'
import { VolumeControl } from './VolumeControl'

export function DesktopControls () {
  const areControlsVisible = usePlayerStore((state) => state.areControlsVisible)
  const isPlaying = usePlayerStore((state) => state.isPlaying)
  const playerLayout = usePlayerStore((state) => state.playerLayout)
  const duration = usePlayerStore((state) => state.duration)
  const currentTime = usePlayerStore((state) => state.currentTime)
  const navigateToNextVideo = usePlayerStore((state) => state.navigateToNextVideo)
  
  const [isQualityOpen, setIsQualityOpen] = useState(false)
  const wasPlayingBeforeSlideRef = useRef<boolean>()
  const isSlidingRef = useRef(false)

  function handleShowControls () {
    if (isSlidingRef.current) return

    showControlsAndScheduleHide()
  }

  function handleHideControls () {
    if (isSlidingRef.current) return

    hideControls()
  }
  
  useEffect(() => {
    handleShowControls()
  }, [isPlaying])
  
  return <>
    <QualityPanel isOpen={isQualityOpen} setIsOpen={setIsQualityOpen} />
    
    <div
      class={`${areControlsVisible ? 'controls' : 'hide'} absolute z-2 left-1/2 top-1/2 -translate-1/2 h-full w-full transition-colors bg-linear-to-t to-20% from-transparent [.controls]:from-black/80 [.hide]:cursor-none`}
      onClick={togglePlayState}
      onMouseMove={handleShowControls}
      onMouseLeave={handleHideControls}
    >
      <div class={`${areControlsVisible ? '' : 'hide'} relative opacity-100 [.hide]:opacity-0 starting:opacity-0 [.hide]:hidden h-full w-full transition-all transition-discrete`}>
        <div class='absolute inset-x-0 bottom-2 flex flex-col gap-2 px-3'>
          <Slider
            id='timeline'
            class='w-full h-2 py-0.5 shr:p-0 transition-all'
            color='bg-linear-to-r from-gradient-start to-gradient-end'
            background='bg-neutral-700'
            stopPropagation
            min={0}
            max={duration ?? 0}
            value={currentTime ?? 0}
            onSlideStart={() => {
              isSlidingRef.current = true
              wasPlayingBeforeSlideRef.current = isPlaying

              pause()
              showControls()
            }}
            onSlideEnd={(value) => {
              isSlidingRef.current = false

              seekTo(value)
              if (wasPlayingBeforeSlideRef.current) play()

              showControlsAndScheduleHide()
            }}
          />

          <div class='flex items-center justify-between'>
            <div class='flex items-center gap-1'>
              {/* Controles izquierdos */}
              <Button class='static size-10' onClick={togglePlayState} icon={() => <IconPlayState isPlaying={isPlaying} />} iconClass='size-7' />
              <Button class='static size-10' icon={IconNext} iconClass='size-7' onClick={navigateToNextVideo} />
              <VolumeControl />
              <TimeControl />
            </div>

            <div class='flex items-center gap-1'>
              {/* Controles derechos */}
              <Button class='static size-10' icon={IconSubtitles} iconClass='size-7' />
              <Button class='static size-10' icon={() => <IconResolution resolution='hd' />} iconClass='size-7' onClick={() => setIsQualityOpen((isOpen) => !isOpen)} />
              <Button class='static size-10' icon={IconSettings} iconClass='size-7' />
              <Button class='static size-10' icon={IconChat} iconClass='size-7' />
              <Button class='static size-10' onClick={togglePictureInPicture} icon={IconMiniPlayer} iconClass='size-7' />
              <Button class='static size-10' onClick={toggleCinemaMode} icon={() => <IconCinema active={playerLayout === 'cinema'} />} iconClass='size-7' />
              <Button class='static size-10' onClick={toggleFullScreen} icon={IconFullScreen} iconClass='size-7' />
            </div>
          </div>
        </div>
      </div>
    </div>
  </>
}
