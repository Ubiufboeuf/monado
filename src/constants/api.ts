import { API_URL } from './env'

export const ENDPOINTS = {
  STREAMS: `${API_URL}/video`,
  RECOMENDATIONS: `${API_URL}/recomendations`,
  METADATA: `${API_URL}/video/info`,
  THUMBNAILS: API_URL,
  AVATARS: `${API_URL}/avatars`,
  SEARCH: `${API_URL}/search`
} as const

export const VIDEOS_LIMIT_PER_REQUEST = 12
