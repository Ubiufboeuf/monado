import { ENDPOINTS, VIDEOS_LIMIT_PER_REQUEST } from '@/constants/api'
import { limit } from '@/lib/utils'
import type { Video } from '@/types/videoTypes'
import { validateVideo } from '@/validations/videos'

interface GetSearchResultsArgs {
  amount?: number
  cursor?: string | null
  query?: string
}

interface GetSearchResultsResult {
  videos: Video[]
  cursor: string
}

export async function getSearchResults ({ query, amount = VIDEOS_LIMIT_PER_REQUEST, cursor = null }: GetSearchResultsArgs = {}): Promise<GetSearchResultsResult | undefined> {
  const limitedAmount = limit(1, amount, VIDEOS_LIMIT_PER_REQUEST)

  const res = await fetch(`${ENDPOINTS.SEARCH}?q=${query}&limit=${limitedAmount}&cursor=${cursor}`)
  const data = await res.json()

  const results: Video[] = []

  for (const video of data.videos) {
    const videoValidation = validateVideo(video)
    if (!videoValidation.success) continue

    results.push({
      ...videoValidation.data,
      thumbnail: `${ENDPOINTS.THUMBNAILS}/${videoValidation.data.thumbnail}`
    })
  }

  return {
    cursor: data.nextCursor,
    videos: results
  }
}
