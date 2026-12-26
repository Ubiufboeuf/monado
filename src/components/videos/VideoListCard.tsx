import type { Video } from '@/types/videoTypes'
import { useState } from 'preact/hooks'
import { Image } from '../ui/Image'
import { formatCompact, formatDate, formatTime } from '@/lib/formatters'

interface Props {
  video: Video
  class?: string
}

export function VideoListCard ({ video: { creator, duration, id, thumbnail, title, upload_utc_date, views }, class: className }: Props) {
  const [principalThumbnailLoaded, setPrincipalThumbnailLoaded] = useState(false)

  return (
    <a
      href={`/watch?v=${id}`}
      class={`${className} flex items-start justify-between gap-2 h-24 sm:h-36 lg:h-32 w-full rounded-lg transition-colors hover:bg-neutral-700/70`}
      title={title}
    >
      <section class='relative flex items-end justify-center h-full aspect-video rounded-lg overflow-hidden'>
        <div class='relative h-full w-full bg-neutral-700 *:pointer-events-none'>
            {/* Fallback */}
            <Image
              src={thumbnail}
              hidden={principalThumbnailLoaded}
            />

            {/* Principal */}
            <Image
              src={thumbnail}
              hidden={!principalThumbnailLoaded}
              onLoad={() => setPrincipalThumbnailLoaded(true)}
            />
        </div>
        <time class='absolute bottom-1.5 right-1.5 bg-[#000a] rounded font-semibold text-xs px-1 py-0.5'>{formatTime(duration)}</time>
      </section>
      <section class='flex-1'>
        <strong class='text-base font-medium text-start line-clamp-2 pt-0.5 pr-3 text-neutral-100'>{title}</strong>
        <span class='text-sm text-start line-clamp-2 pt-0.5 text-neutral-400'>{creator.name}</span>
        <span class='text-sm text-start line-clamp-2 pt-0.5 text-neutral-400'>{formatCompact(views)} • {formatDate(upload_utc_date)}</span>
      </section>
    </a>
  )
}
