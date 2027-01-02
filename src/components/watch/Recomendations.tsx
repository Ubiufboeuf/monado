import type { Video } from '@/types/videoTypes'
import { VideoListCard } from '../videos/VideoListCard'
import { Observer } from '../ui/Observer'

interface Props {
  videos: Video[]
  cursor: string | undefined
  next: () => void
}

const options: IntersectionObserverInit = {
  rootMargin: '0px 0px 0px 0px',
  threshold: 0
}

export function Recomendations ({ videos, cursor, next }: Props) {  
  return (
    <section class='relative flex flex-col gap-6 xs:gap-2'>
      { videos.map((video) => <VideoListCard key={video.id} video={video} />) }
      <Observer
        options={options}
        onObserve={() => cursor && next()}
        hidden={!cursor}
      />
    </section>
  )
}
