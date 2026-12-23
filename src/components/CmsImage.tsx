import Image from 'next/image'
import type { Media } from '@/payload-types'
import { ImagePlaceholder } from './ImagePlaceholder'
import { cn } from '@/lib/cn'
import { imageSrc } from '@/lib/imageSrc'

/** Renders an uploaded image, or the branded placeholder when there is none yet. */
export function CmsImage({
  media,
  placeholderLabel,
  alt,
  sizes = '100vw',
  className,
  priority,
}: {
  media: Media | number | string | null | undefined
  placeholderLabel: string
  alt?: string
  sizes?: string
  className?: string
  priority?: boolean
}) {
  if (!media || typeof media !== 'object' || !media.url || !media.mimeType?.startsWith('image/')) {
    return <ImagePlaceholder label={placeholderLabel} className={className} />
  }
  return (
    <div className={cn('relative overflow-hidden bg-stone', className)}>
      <Image
        src={imageSrc(media.url)}
        alt={alt ?? media.alt ?? ''}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
        style={
          media.focalX != null && media.focalY != null
            ? { objectPosition: `${media.focalX}% ${media.focalY}%` }
            : undefined
        }
      />
    </div>
  )
}
