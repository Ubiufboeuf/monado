interface Props {
  src: string | undefined
  decoding?: HTMLImageElement['decoding']
  loading?: HTMLImageElement['loading']
  class?: string
  hidden?: boolean
  onLoad?: () => void
}

export function Image ({ src, decoding, loading, class: className = '', hidden, onLoad }: Props) {
  if (!src) return
  
  return (
    <img
      src={src}
      decoding={decoding}
      loading={loading}

      class={`${className} h-full w-full object-cover opacity-0`}
      hidden={hidden}
      
      onError={e => e.currentTarget.hidden = true}
      onLoad={e => {
        e.currentTarget.classList.remove('opacity-0')
        onLoad?.()
      }}
    />
  )
}
