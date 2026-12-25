import type { Video } from '@/types/videoTypes'
import type { TargetedEvent, TargetedMouseEvent } from 'preact'
import { navigate } from 'astro:transitions/client'
import { formatCompact, formatDate, formatTime } from '@/lib/formatters'
import { Thumbnail } from '../ui/Thumbnail'
import { useState } from 'preact/hooks'
import { IconDots } from '../ui/Icons'

interface Props {
  video: Video
  class?: string
}

export function VideoCard ({ video: { id, title, duration, thumbnail, views, upload_utc_date, creator }, class: className = '' }: Props) {
  const [principalThumbnailLoaded, setPrincipalThumbnailLoaded] = useState(false)

  function changeVideo (event: TargetedMouseEvent<HTMLElement>) {
    event.preventDefault()
    navigate(`/watch?v=${id}`)
  }

  function navigateToCreatorChannel (event: TargetedEvent<HTMLButtonElement>) {
    event.preventDefault()
    event.stopPropagation()
    
    if (creator.id.startsWith('@')) {
      navigate(creator.id)
      return
    }

    navigate(`/channel/${creator.id}`)
  }

  function showOptions (event: TargetedMouseEvent<HTMLButtonElement>) {
    event.preventDefault()
    event.stopPropagation()

    console.log('show options')
  }

  return (
    <article class={`${className} cardWrapper group relative flex justify-center`}>
      <div class='not-xs:hidden absolute h-full w-full xs:not-sm:w-[max(80%,var(--breakpoint-xs))] sm:not-md:w-[min(100%,500px)] left-1/2 top-1/2 -translate-1/2 rounded-xl pointer-events-none transition-all duration-200 scale-98 group-hover:scale-103 opacity-0 group-hover:opacity-100 group-[:has(.dots:hover)]:opacity-0 group-[:has(.dots:hover)]:scale-98 bg-neutral-700/40' />
      <a
        href={`/watch?v=${id}`}
        class='videoCard h-fit w-full xs:not-sm:w-[max(80%,var(--breakpoint-xs))] sm:not-md:w-[min(100%,500px)] cursor-pointer items-start flex flex-col xs:rounded-xl transition-colors not-xs:active:bg-neutral-700/40 not-xs:group-[:has(.dots:hover)]:bg-transparent'
        onClick={changeVideo}
        title={title}
      >
        <section class='w-full aspect-video bg-black xs:rounded-xl flex items-end justify-center relative overflow-hidden'>
          <div class='h-full w-full bg-neutral-700 relative'>
            {/* Fallback */}
            <Thumbnail
              src={thumbnail}
              hidden={principalThumbnailLoaded}
            />

            {/* Principal */}
            <Thumbnail
              src={thumbnail}
              hidden={!principalThumbnailLoaded}
              onLoad={() => setPrincipalThumbnailLoaded(true)}
            />
          </div>
          <time class='absolute bottom-2 right-2 bg-[#000a] rounded font-semibold text-xs px-1 py-0.5'>{formatTime(duration)}</time>
          <div class='w-full h-1 absolute bottom-0 bg-[#666a]' hidden/* ={userVideoInfo?.timeSeen} */>
            <div class='bg-[#DC2626] h-full rounded-full' style={{
              width: /* userVideoInfo?.timeSeen ? `calc(100%/(${duration}/${userVideoInfo.timeSeen}))` :  */ '0px'
            }} />
          </div>
        </section>
        <section class='w-full h-20 xs:h-24 text-sm relative grid grid-cols-[48px_1fr_36px] not-xs:px-3 pt-3'>
          <div class='h-full w-full flex items-start justify-start'>
            <button
              class='h-fit w-fit aspect-square flex items-center justify-start pointer-events-auto cursor-pointer'
              onClick={navigateToCreatorChannel}
            >
              <div class='size-9 aspect-square object-contain max-h-full max-w-full rounded-full overflow-hidden bg-neutral-700'>
                {/* { video?.uploader_id && <img
                    src={`http://localhost:1234/avatar/${uploader_id}`} alt={'a'}
                    class='size-full'
                  />
                } */}
              </div>
            </button>
          </div>
          <div class='flex-1 text-neutral-400 flex flex-col items-start'>
            <h1 class='text-base font-medium text-start line-clamp-2 text-neutral-100'>{title}</h1>
            <span>{creator.name} • {formatCompact(views)} • {formatDate(upload_utc_date)}</span>
          </div>
          <div title='' class='h-full w-full flex-1'>
            <button
              class='dots cursor-pointer rounded-full aspect-square size-9 flex items-center justify-center transition-colors not-mobile:hover:bg-neutral-700/70 pointer-coarse:active:bg-neutral-700/70'
              onClick={showOptions}
            >
              <div class='size-5 overflow-hidden flex items-center justify-center pointer-events-none'>
                <IconDots />
              </div>
            </button>
          </div>
        </section>
      </a>
    </article>
  )
}
