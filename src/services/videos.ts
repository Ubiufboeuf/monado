import { ENDPOINTS, VIDEOS_LIMIT_PER_REQUEST } from '@/constants/api'
import { limit } from '../lib/utils'
import type { Video } from '@/types/videoTypes'
import { validateVideo } from '@/validations/videos'

interface GetVideosArgs {
  amount?: number
  cursor?: string | null
}

interface GetVideosResult {
  videos: Video[]
  cursor: string
}

export async function getVideos ({ amount = VIDEOS_LIMIT_PER_REQUEST, cursor = null }: GetVideosArgs = {}): Promise<GetVideosResult | undefined> {
  const limitedAmount = limit(1, amount, VIDEOS_LIMIT_PER_REQUEST)

  const res = await fetch(`${ENDPOINTS.RECOMENDATIONS}?limit=${limitedAmount}&cursor=${cursor}`)
  const data = await res.json()

  const videos: Video[] = []

  for (const video of data.videos) {
    const videoValidation = validateVideo(video)
    if (!videoValidation.success) continue

    videos.push({
      ...videoValidation.data,
      thumbnail: `${ENDPOINTS.THUMBNAILS}/${videoValidation.data.thumbnail}`
    })
  }

  return {
    videos,
    cursor: data.nextCursor
  }
}
