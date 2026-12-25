import { VideoSchema } from '@/schemas/videoSchemas'

export function validateVideo (data: unknown) {
  return VideoSchema.safeParse(data)
}
