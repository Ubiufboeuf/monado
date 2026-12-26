import { useRecomendations } from '@/hooks/useRecomendations'
import { RecomendationsError } from './RecomendationsError'
import { Recomendations } from './Recomendations'
import { VideoListCardFallback } from '../videos/VideoListCardFallback'

export function RecomendationsContent ({ id }: { id: string }) {
  const { isReady, videos, error, cursor, next } = useRecomendations({ id })

  if (isReady && videos.length) return <Recomendations videos={videos} cursor={cursor} next={next} />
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
