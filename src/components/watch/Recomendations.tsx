import type { Video } from '@/types/videoTypes'
import { VideoListCard } from '../videos/VideoListCard'

interface Props {
  videos: Video[]
}

export function Recomendations ({ videos }: Props) {
  return (
    <section class='flex flex-col gap-6 xs:gap-2'>
      { videos.map((video) => (
        <VideoListCard key={video.id} video={video} />
      )) }
    </section>
  )
}
