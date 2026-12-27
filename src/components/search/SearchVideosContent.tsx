import { useSearchVideos } from '@/hooks/useSearchVideos'
import { VideoListCardFallback } from '../videos/VideoListCardFallback'
import { SearchError } from './SearchError'
import { SearchVideos } from './SearchVideos'

interface Props {
  query: string
}

export function SearchVideosContent ({ query }: Props) {
  const { isReady, results, error, cursor, next } = useSearchVideos({ query })
  
  if (isReady && results.length) return <SearchVideos videos={results} cursor={cursor} next={next} />
  if (isReady) return <SearchError error={error} />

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
