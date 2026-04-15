import type { Locale } from '../types'
import { ImagePanel } from './ImagePanel'
import type { ChapterImageId } from '../data/chapterImages'

interface ChapterImageProps {
  chapterId: ChapterImageId
  locale?: Locale
  className?: string
  imageClassName?: string
  priorityLabel?: string
}

export function ChapterImage({
  chapterId,
  locale = 'en',
  className = '',
  imageClassName = '',
  priorityLabel,
}: ChapterImageProps) {
  return (
    <ImagePanel
      slotId={chapterId}
      locale={locale}
      className={className}
      imageClassName={imageClassName}
      priorityLabel={priorityLabel}
    />
  )
}
