import { useRef, useState } from 'preact/hooks'

interface Props {
  id: string
  class?: string
  color?: string
  background?: string
  stopPropagation?: boolean
  min: number
  max: number
  value: number
  onSlideStart?: () => void
  onSlide?: (value: number) => void
  onSlideEnd?: (value: number) => void
}

function calculateProgress (min: number, value: number, max: number) {
  if (![min, value, max].every(Number.isFinite)) return 0
  if (max <= min) return 0

  return Math.max(0, Math.min(100, (value - min) / (max - min) * 100))
}

export function Slider ({ id, class: className, color, background, stopPropagation = false, min, max, value, onSlideStart, onSlide, onSlideEnd }: Props) {
  const sliderRef = useRef<HTMLDivElement>(null)
  const [dragProgress, setDragProgress] = useState<number | null>(null)

  const progress = dragProgress ?? calculateProgress(min, value, max)

  function slide (event: PointerEvent) {
    const slider = sliderRef.current
    if (!slider) return

    const rect = slider.getBoundingClientRect()
    if (!rect.width) return

    const position = event.clientX - rect.left
    const ratio = Math.max(0, Math.min(1, position / rect.width))

    setDragProgress(ratio * 100)

    const value = min + ratio * (max - min)
    onSlide?.(value)

    return value
  }

  function handleSlideStart (event: PointerEvent) {
    if (event.button !== 0) return

    event.preventDefault()
    sliderRef.current?.setPointerCapture(event.pointerId)

    onSlideStart?.()
    slide(event)
  }

  function handleSlide (event: PointerEvent) {
    if (!sliderRef.current?.hasPointerCapture(event.pointerId)) return

    slide(event)
  }

  function handleSlideEnd (event: PointerEvent) {
    const slider = sliderRef.current
    if (!slider?.hasPointerCapture(event.pointerId)) return

    const finalValue = slide(event)

    if (finalValue !== undefined) {
      onSlideEnd?.(finalValue)
    }

    slider.releasePointerCapture(event.pointerId)
  }

  function handleLostCapture () {
    setDragProgress(null)
  }

  return (
    <div
      id={id}
      ref={sliderRef}
      class={`${className} relative flex items-center justify-center touch-none`}
      onPointerDown={handleSlideStart}
      onPointerMove={handleSlide}
      onPointerUp={handleSlideEnd}
      onLostPointerCapture={handleLostCapture}
      onClick={e => stopPropagation && e.stopPropagation()}
    >
      <div class={`${color} thumb absolute top-1/2 -translate-1/2 h-full scale-200 aspect-square rounded-full`} style={{ left: `${progress}%` }} />
      <div class={`${background} h-full w-full rounded-full overflow-hidden`}>
        <div class={`${color} h-full`} style={{ width: `${progress}%` }} />
      </div>
    </div>
  )
}
