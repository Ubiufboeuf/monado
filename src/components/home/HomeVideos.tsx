import type { Video } from '@/types/videoTypes'
import { VideoCard } from '../videos/VideoCard'

interface Props {
  videos: Video[]
}

export function HomeVideos ({ videos }: Props) {
  return (
    <div class='grid justify-center items-start gap-4 grid-cols-[repeat(auto-fill,minmax(312px,1fr))] h-fit w-full max-h-fit max-w-full overflow-hidden pb-6 sm:px-6 sm:pt-3 not-desktop:pb-tbh [content-visibility:auto]'>
      { videos.map((video) => (
        <VideoCard key={video.id} video={video} />
      )) }
    </div>
  )
}
