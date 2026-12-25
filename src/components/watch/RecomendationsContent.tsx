import { useHomeVideos } from '@/hooks/useHomeVideos'
import { RecomendationsError } from './RecomendationsError'
import { Recomendations } from './Recomendations'
import { VideoListCardFallback } from '../videos/VideoListCardFallback'

export function RecomendationsContent ({}: { id: string }) {
  const { isReady, videos, error } = useHomeVideos()

  if (isReady && videos.length) return <Recomendations videos={videos} />
  if (isReady) return <RecomendationsError error={error} />

  return (
    <section class='flex flex-col gap-6 xs:gap-2'>
      <VideoListCardFallback />
      <VideoListCardFallback />
      <VideoListCardFallback />
      <VideoListCardFallback />
      <VideoListCardFallback />
      <VideoListCardFallback />
      <VideoListCardFallback />
      <VideoListCardFallback />
      <VideoListCardFallback />
      <VideoListCardFallback />
      <VideoListCardFallback />
      <VideoListCardFallback />
    </section>
  )
}
