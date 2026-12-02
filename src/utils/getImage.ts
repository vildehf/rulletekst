import type { Media } from '@/payload-types'

export function getImage(image?: Media | number | null) {
  if (!image || typeof image === 'number') {
    return null
  }

  return image
}
