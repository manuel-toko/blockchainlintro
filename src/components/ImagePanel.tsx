import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { chapterImages } from '../data/chapterImages'
import type { Locale } from '../types'
import { ImagePlaceholderPanel } from './ImagePlaceholderPanel'

interface ImagePanelProps {
  slotId: string
  locale?: Locale
  className?: string
  imageClassName?: string
  priorityLabel?: string
}

export function ImagePanel({
  slotId,
  locale = 'en',
  className = '',
  imageClassName = '',
  priorityLabel,
}: ImagePanelProps) {
  const [failed, setFailed] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const image = chapterImages[slotId as keyof typeof chapterImages]
  const copy =
    locale === 'ja'
      ? {
          expand: 'クリックして拡大',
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

  if (!image) {
    return null
  }

  const caption = locale === 'ja' ? image.captionJa ?? image.caption : image.caption
  const label = priorityLabel ?? (locale === 'ja' ? image.labelJa ?? image.label : image.label)
  const isDiagram = image.tone === 'diagram'
  const imageHeight = image.imageHeight ?? 280
  const responsiveHeight = `clamp(220px, 46vw, ${imageHeight}px)`

  if (failed || !image.src) {
    return (
      <ImagePlaceholderPanel
        label={label}
        caption={caption}
        hintPath={image.hintPath}
        className={className}
        locale={locale}
      />
    )
  }

  return (
    <>
      <figure
        className={[
          'overflow-hidden rounded-[1.6rem] bg-[#101010]',
          className,
        ].join(' ')}
      >
        <div className="relative bg-[#0f0f10] py-2">
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="group relative block w-full text-left"
            aria-label={copy.expand}
          >
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              onError={() => setFailed(true)}
              className={[
                'w-full bg-[#171717] object-contain transition duration-300 group-hover:scale-[1.018] group-hover:brightness-[1.06]',
                imageClassName,
              ].join(' ')}
              style={{
                objectPosition: image.objectPosition,
                height: responsiveHeight,
                filter: isDiagram
                  ? 'brightness(0.94) saturate(0.9) contrast(1.06)'
                  : 'brightness(0.98) saturate(0.96) contrast(1.02)',
              }}
            />
            <div
              className={[
                'pointer-events-none absolute inset-0 rounded-[1.45rem]',
                isDiagram
                  ? 'bg-[linear-gradient(180deg,rgba(4,6,8,0.03),rgba(4,6,8,0.08)_46%,rgba(4,6,8,0.56))]'
                  : 'bg-[linear-gradient(180deg,rgba(4,6,8,0.01),rgba(4,6,8,0.08)_46%,rgba(4,6,8,0.5))]',
              ].join(' ')}
            />
            <div className="pointer-events-none absolute right-3 top-3 rounded-full border border-white/10 bg-black/45 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-100 opacity-0 transition duration-300 group-hover:opacity-100 sm:right-4 sm:top-4 sm:px-3 sm:text-[11px] sm:tracking-[0.16em]">
              {copy.expand}
            </div>
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-8">
              <span className="chip inline-flex rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c8ffd9]">
                {label}
              </span>
              <p className="mt-2 max-w-2xl text-[0.96rem] leading-7 text-slate-100 sm:mt-3 sm:text-[1.02rem] sm:leading-8">{caption}</p>
            </div>
          </button>
        </div>
      </figure>

      {expanded && typeof document !== 'undefined'
        ? createPortal(
            <div
              className="fixed inset-0 z-[300] flex items-center justify-center bg-black/86 px-4 py-6 backdrop-blur-md"
              onClick={() => setExpanded(false)}
            >
              <div
              className="relative w-full max-w-7xl rounded-[2rem] border border-white/8 bg-[#0b0d11]/98 p-4 shadow-[0_40px_140px_rgba(0,0,0,0.78)] sm:p-6"
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  className="glass-button absolute right-4 top-4 z-10 rounded-full px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-100"
                >
                  {copy.close}
                </button>
                <div className="flex flex-col gap-4">
                  <div className="rounded-[1.5rem] bg-[#111317] p-3 sm:p-4">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="max-h-[78vh] w-full rounded-[1.2rem] bg-[#1c1c1e] object-contain"
                      style={{
                        objectPosition: image.objectPosition,
                        filter: isDiagram
                          ? 'brightness(0.9) saturate(0.94) contrast(1.06)'
                          : 'brightness(0.95) saturate(0.96) contrast(1.03)',
                      }}
                    />
                  </div>
                  <div className="px-2">
                    <span className="chip inline-flex rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c8ffd9]">
                      {label}
                    </span>
                    <p className="mt-3 max-w-3xl text-[1.04rem] leading-8 text-slate-100">{caption}</p>
                  </div>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  )
}
