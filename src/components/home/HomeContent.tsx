import { VideoCardFallback } from '../videos/VideoCardFallback'
import { HomeError } from './HomeError'
import { HomeVideos } from './HomeVideos'
import { useHomeVideos } from '@/hooks/useHomeVideos'

export function HomeContent () {
  const { isReady, videos, error } = useHomeVideos()
  
  if (isReady && videos.length) return <HomeVideos videos={videos} />
  if (isReady) return <HomeError error={error} />

  return (
    <div class='grid justify-center items-start gap-4 grid-cols-[repeat(auto-fill,minmax(312px,1fr))] h-fit w-full max-h-fit max-w-full overflow-x-hidden pb-6 sm:px-6 sm:pt-3 not-desktop:pb-tbh'>
      <VideoCardFallback />
      <VideoCardFallback />
      <VideoCardFallback />
      <VideoCardFallback />
      <VideoCardFallback />
      <VideoCardFallback />
      <VideoCardFallback />
      <VideoCardFallback />
      <VideoCardFallback />
      <VideoCardFallback />
      <VideoCardFallback />
      <VideoCardFallback />
    </div>
  )
}
