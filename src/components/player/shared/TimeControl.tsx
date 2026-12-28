import { useState } from 'preact/hooks'
import { Button } from './Button'
import { formatTime } from '@/lib/formatters'
import { usePlayerStore } from '@/stores/usePlayerStore'

interface Props {
  class?: string
}

export function TimeControl ({ class: className = '' }: Props) {
  const duration = usePlayerStore((state) => state.duration)
  const currentTime = usePlayerStore((state) => state.currentTime)
  const [showingCurrentTime, setShowingCurrentTime] = useState(true)
  
  return (
    <Button
      class={`${className} static h-10 w-fit px-3`}
      onClick={() => setShowingCurrentTime(prev => !prev)}
    >
      { showingCurrentTime
        ? <span>{formatTime(currentTime ?? 0)}</span>
        : <span>-{formatTime((duration ?? 0) - (currentTime ?? 0))}</span>
      }
      &nbsp;/&nbsp;
      <span>{formatTime(duration ?? 0)}</span>
    </Button>
  )
}
