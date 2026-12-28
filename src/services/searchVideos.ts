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
  cursor: string | null
}

export async function getSearchResults ({ query, amount = VIDEOS_LIMIT_PER_REQUEST, cursor = null }: GetSearchResultsArgs = {}): Promise<GetSearchResultsResult> {
  if (!query?.trim()) {
    return { videos: [], cursor: null }
  }

  const limitedAmount = limit(1, amount, VIDEOS_LIMIT_PER_REQUEST)
  const params = new URLSearchParams({ q: query.trim(), limit: String(limitedAmount) })

  if (cursor !== null) params.set('cursor', cursor)

  const res = await fetch(`${ENDPOINTS.SEARCH}?${params}`)

  if (!res.ok) {
    throw new Error(`Error de búsqueda: HTTP ${res.status}`)
  }

  const data = await res.json()

  if (!data || !Array.isArray(data.videos) || (data.nextCursor !== null && typeof data.nextCursor !== 'string')) {
    throw new Error('Respuesta de búsqueda inválida')
  }

  const videos: Video[] = []

  for (const video of data.videos) {
    const validation = validateVideo(video)
    if (!validation.success) continue

    videos.push({
      ...validation.data,
      thumbnail: `${ENDPOINTS.THUMBNAILS}/${validation.data.thumbnail}`
    })
  }

  return {
    videos,
    cursor: data.nextCursor
  }
}
