import { usePlayerStore } from '@/stores/usePlayerStore'
import { Button } from '../shared/Button'
import { IconVolume } from '@/components/ui/Icons'
import { Slider } from '@/components/ui/Slider'
import { showControls, showControlsAndScheduleHide, toggleMute } from '@/lib/player/playerActions'

interface Props {
  class?: string
}

export function VolumeControl ({ class: className = '' }: Props) {
  const muted = usePlayerStore((state) => state.muted)
  const volume = usePlayerStore((state) => state.volume)
  const setVolume = usePlayerStore((state) => state.setVolume)

  return (
    <div class={`${className} group flex items-center gap-2 overflow-hidden w-10 shr:w-30 transition-all [interpolate-size:allow-keywords] shr:bg-neutral-400/30 rounded-full`} onClick={(e) => e.stopPropagation()}>
      <Button
        class='static size-10 shrink-0 shr:bg-transparent'
        icon={() => <IconVolume volume={volume} muted={muted} />}
        iconClass='size-7'
        onClick={toggleMute}
      />

      <Slider
        id='volume'
        class='w-12 h-4 [&_.thumb]:scale-100! py-1.5 shr:py-1 transition-all group-not-shr:hidden'
        color='bg-white'
        background='bg-neutral-700'
        min={0}
        max={1}
        value={volume}
        onSlideStart={showControls}
        onSlide={setVolume}
        onSlideEnd={showControlsAndScheduleHide}
        stopPropagation
      />
    </div>
  )
}
