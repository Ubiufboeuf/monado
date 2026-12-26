import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'
import type { ComponentChildren } from 'preact'
import { useRef } from 'preact/hooks'

interface Props {
  options: IntersectionObserverInit
  onObserve: () => void
  hidden: boolean
  children?: ComponentChildren
}

export function Observer ({ options, onObserve, hidden, children }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)

  useIntersectionObserver(containerRef, onObserve, options)
  
  return <>
    <div ref={containerRef} class='absolute -z-100 left-1/2 -translate-x-1/2 bottom-[-20dvh] h-dvh w-full pointer-events-none' />
    <div
      class='col-span-full h-16 not-xs:pb-4 w-full flex justify-center items-center gap-4 text-neutral-200'
      hidden={hidden}
    >
      {children}
    </div>
  </>
}
