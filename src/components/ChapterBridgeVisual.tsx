import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { chapterImages } from '../data/chapterImages'
import type { Chapter, Locale } from '../types'
import { ChapterBridgeArtwork } from './ChapterBridgeArtwork'

interface ChapterBridgeVisualProps {
  chapter: Chapter
  locale?: Locale
}

export function ChapterBridgeVisual({ chapter, locale = 'en' }: ChapterBridgeVisualProps) {
  const image = chapterImages[chapter.id as keyof typeof chapterImages]
  const [expanded, setExpanded] = useState(false)
  const copy =
    locale === 'ja'
      ? {
          expand: 'クリックで拡大',
          close: '閉じる',
        }
      : {
          expand: 'Click to enlarge',
          close: 'Close',
        }

  useEffect(() => {
    if (!expanded) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setExpanded(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [expanded])

  const caption = image ? (locale === 'ja' ? image.captionJa ?? image.caption : image.caption) : ''

  return (
    <>
      <div className="panel-fade px-2 sm:px-4">
        <figure
          className={[
            'relative overflow-hidden rounded-[1.6rem] bg-[rgba(9,10,11,0.48)] backdrop-blur-[6px]',
            'min-h-[21rem] sm:min-h-[23rem]',
          ].join(' ')}
        >
          {image?.src ? (
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="group relative flex min-h-[21rem] w-full items-center justify-center bg-[rgba(10,11,12,0.38)] px-6 py-6 text-left transition duration-300 hover:bg-[rgba(10,11,12,0.28)] sm:min-h-[23rem] sm:px-8 sm:py-8"
              aria-label={copy.expand}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="block max-h-[26rem] w-full object-contain transition duration-300 group-hover:scale-[1.018] group-hover:brightness-[1.08] sm:max-h-[30rem]"
                style={{
                  objectPosition: image.objectPosition ?? 'center center',
                  filter:
                    image.tone === 'diagram'
                      ? 'brightness(1) saturate(0.96) contrast(1.06)'
                      : 'brightness(1.02) saturate(0.98) contrast(1.03)',
                }}
              />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.01),rgba(5,5,5,0.02)_42%,rgba(5,5,5,0.18))]" />
              <div className="pointer-events-none absolute right-5 top-5 rounded-full bg-black/36 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-100 opacity-0 transition duration-300 group-hover:opacity-100">
                {copy.expand}
              </div>
            </button>
          ) : (
            <ChapterBridgeArtwork chapterId={chapter.id} />
          )}
        </figure>
      </div>

      {expanded && image && typeof document !== 'undefined'
        ? createPortal(
            <div
              className="fixed inset-0 z-[360] flex items-center justify-center bg-black/88 px-4 py-6 backdrop-blur-md"
              onClick={() => setExpanded(false)}
            >
              <div
                className="relative flex max-h-[92vh] w-full max-w-[92rem] flex-col gap-4 overflow-hidden rounded-[2rem] bg-[rgba(8,9,10,0.96)] p-4 shadow-[0_42px_160px_rgba(0,0,0,0.8)] sm:p-6"
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  className="glass-button absolute right-4 top-4 z-10 rounded-full px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-100"
                >
                  {copy.close}
                </button>
                <div className="min-h-0 flex-1 rounded-[1.5rem] bg-[rgba(17,19,23,0.72)] p-3 sm:p-4">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="max-h-[78vh] w-full rounded-[1.1rem] object-contain"
                    style={{
                      objectPosition: image.objectPosition ?? 'center center',
                      filter:
                        image.tone === 'diagram'
                          ? 'brightness(1.02) saturate(0.96) contrast(1.06)'
                          : 'brightness(1.02) saturate(0.98) contrast(1.03)',
                    }}
                  />
                </div>
                <p className="max-w-4xl px-2 text-[1.02rem] leading-8 text-slate-200">{caption}</p>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  )
}
