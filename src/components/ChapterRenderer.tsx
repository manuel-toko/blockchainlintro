import { createElement } from 'react'
import { chapterImages } from '../data/chapterImages'
import type { Chapter, Locale } from '../types'
import { ChapterBridgeVisual } from './ChapterBridgeVisual'
import { ChapterHeader } from './ChapterHeader'
import { ImagePanel } from './ImagePanel'
import { KeyTakeawayBox } from './KeyTakeawayBox'
import { SectionBlock } from './SectionBlock'

interface ChapterRendererProps {
  chapter: Chapter
  onPrevious: () => void
  onNext: () => void
  hasPrevious: boolean
  hasNext: boolean
  presentationMode: boolean
  showNotes: boolean
  locale: Locale
}

export function ChapterRenderer({
  chapter,
  onPrevious,
  onNext,
  hasPrevious,
  hasNext,
  presentationMode,
  showNotes,
  locale,
}: ChapterRendererProps) {
  const title = locale === 'ja' ? chapter.titleJa ?? chapter.title : chapter.title
  const summary = locale === 'ja' ? chapter.summaryJa ?? chapter.summary : chapter.summary
  const bullets = locale === 'ja' ? chapter.bulletsJa ?? chapter.bullets : chapter.bullets
  const sections = locale === 'ja' ? chapter.sectionsJa ?? chapter.sections : chapter.sections
  const speakerNotes =
    locale === 'ja' ? chapter.speakerNotesJa ?? chapter.speakerNotes : chapter.speakerNotes
  const takeaway = locale === 'ja' ? chapter.takeawayJa ?? chapter.takeaway : chapter.takeaway
  const sourceNote = locale === 'ja' ? chapter.sourceNoteJa ?? chapter.sourceNote : chapter.sourceNote
  const imageSlots = chapter.imageSlots?.length ? chapter.imageSlots : undefined
  const inlineImageSlots = imageSlots?.filter((slot) => slot.key !== chapter.id)
  const isIntroLayout = chapter.layout === 'intro'
  const firstImageSourceNote =
    imageSlots?.find((slot) => slot.key in chapterImages)?.key
      ? (() => {
          const imageId = imageSlots.find((slot) => slot.key in chapterImages)!.key as keyof typeof chapterImages
          const image = chapterImages[imageId]
          const sourceNoteJa = 'sourceNoteJa' in image ? image.sourceNoteJa : undefined
          const sourceNote = 'sourceNote' in image ? image.sourceNote : undefined
          return locale === 'ja' ? sourceNoteJa ?? sourceNote : sourceNote
        })()
      : null
  const sectionHeading =
    sections?.length
      ? locale === 'ja'
        ? '璜栨枃妲嬫垚'
        : 'Thesis structure'
      : locale === 'ja'
        ? '鍙傝€冨洺'
        : 'Visual reference'
  const inheritedSourceNote =
    !sourceNote &&
    [
      'trust-problem',
      'hash-fundamentals',
      'hash-playground',
      'blocks-and-linking',
      'tamper-propagation',
      'mining-consensus',
    ].includes(chapter.id)
      ? locale === 'ja'
        ? '鍙傝€冩敞瑷? 绗?銆?绔犮伄鍒濆鑰呭悜銇戣鏄庛伅銆佸粬闆嘲銇?Blockchain Tutorial 銇?/src/assets/pdf 鍐呫伄銉兗銈儷 PDF 銈掑弬鑰冦伀鍐嶆鎴愩仐銇︺亜銈嬨€?'
        : 'Reference note: the beginner-facing wording in Chapters 1-6 was reshaped with inspiration from Liao Xuefeng’s Blockchain Tutorial and the local PDFs in /src/assets/pdf.'
      : null
  const copy =
    locale === 'ja'
      ? {
          intro:
            '鍚勭珷銇€佹暀銇堛倠妲嬮€犮仺銉┿偆銉栥伄瀹熸紨銈掍竴浣撳寲銇椼€佹蹇点仺鍕曘亶銈掗爢鐣伀鐞嗚В銇с亶銈嬨倛銇嗐伀銇椼仸銇勩倠銆?',
          bulletsHeading: '閲嶈銉濄偆銉炽儓',
          notesHeading: '瑭辫€呫儭銉?',
          footer:
            '銉溿偪銉炽伨銇熴伅鐭㈠嵃銈兗銇х珷銈掔Щ鍕曘仹銇嶃倠銆傘儙銉笺儓銇繀瑕併仾銇ㄣ亶銇犮亼琛ㄧず銇欍倠銆?',
          previous: '鍓嶃伕',
          next: '娆°伕',
        }
      : {
          intro:
            'Each chapter combines a simple teaching frame with one live interactive proof, so the audience can follow the concept before they watch it happen.',
          bulletsHeading: 'Key teaching bullets',
          notesHeading: 'Speaker notes',
          footer:
            'Navigate with the buttons or keyboard arrows. The content stays presentation-first while notes remain optional.',
          previous: 'Previous',
          next: 'Next',
        }
  const renderedContent = chapter.interactiveComponent ?? chapter.component
  const interactiveNode =
    typeof renderedContent === 'function' ? createElement(renderedContent, { locale }) : renderedContent ?? null

  return (
    <section className="flex h-full min-w-0 flex-col gap-6 sm:gap-8">
      {isIntroLayout ? (
        <>
          {interactiveNode ? <div className="panel-fade flex-1">{interactiveNode}</div> : null}

          {showNotes && speakerNotes?.length ? (
            <div className="soft-divider border-t px-2 pt-5 sm:px-4">
              <p className="text-[12px] font-semibold uppercase tracking-[0.32em] text-slate-500">
                {copy.notesHeading}
              </p>
              <div className="mt-4 space-y-0">
                {speakerNotes.map((note, index) => (
                  <div
                    key={note}
                    className={[
                      'status-row py-4 text-[1.02rem] leading-8 text-slate-200',
                      index === 0 ? 'border-t-0 pt-0' : '',
                    ].join(' ')}
                  >
                    {note}
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </>
      ) : (
        <>
          <div className="panel-fade px-2 py-3 sm:px-4 sm:py-6">
            <ChapterHeader
              title={title}
              summary={summary ?? copy.intro}
              presentationMode={presentationMode}
            />

            <div className="mt-8 space-y-5 sm:mt-10">
              <div className="px-1 py-3 sm:px-2">
                <p className="text-[12px] font-semibold uppercase tracking-[0.32em] text-slate-500">
                  {copy.bulletsHeading}
                </p>
                  <ul className="mt-5 space-y-4 text-base sm:space-y-5 sm:text-[1.08rem]">
                  {bullets.map((bullet, index) => (
                    <li key={bullet} className="flex gap-3 sm:gap-4 text-slate-100">
                      <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[#1DB954] shadow-[0_0_10px_rgba(29,185,84,0.4)]" />
                      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#1DB954]/20 text-xs font-semibold text-[#c8ffd9]">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="min-w-0 max-w-4xl leading-8 text-slate-100/94">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {showNotes && speakerNotes?.length ? (
                <div className="soft-divider border-t px-1 pt-5 sm:px-2">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.32em] text-slate-500">
                    {copy.notesHeading}
                  </p>
                  <div className="mt-4 space-y-0">
                    {speakerNotes.map((note, index) => (
                      <div
                        key={note}
                        className={[
                          'status-row py-4 text-[1.02rem] leading-8 text-slate-200',
                          index === 0 ? 'border-t-0 pt-0' : '',
                        ].join(' ')}
                      >
                        {note}
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          <ChapterBridgeVisual chapter={chapter} locale={locale} />

          {sections?.length || inlineImageSlots?.length ? (
            <SectionBlock title={sectionHeading}>
              <div
                className={[
                  'grid gap-6',
                  sections?.length && inlineImageSlots?.length
                    ? 'xl:grid-cols-[1.12fr_0.88fr]'
                    : inlineImageSlots?.length
                      ? 'grid-cols-1'
                      : 'grid-cols-1',
                ].join(' ')}
              >
                {sections?.length ? (
                  <div className="px-2 py-2 sm:px-3">
                    <div className="space-y-0">
                      {sections.map((section, index) => (
                        <div
                          key={section.title}
                          className={[
                            'status-row py-5',
                            index === 0 ? 'border-t-0 pt-0' : '',
                          ].join(' ')}
                        >
                          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6ee7a4]">
                            {locale === 'ja' ? '绡€' : 'Section'}
                          </p>
                          <h3 className="mt-3 text-[1.42rem] font-semibold text-white">{section.title}</h3>
                          <p className="mt-3 max-w-4xl text-[1.05rem] leading-8 text-slate-300">
                            {section.body}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}

                {inlineImageSlots?.length ? (
                  <div className="grid gap-5">
                    {inlineImageSlots.map((slot) => (
                      <ImagePanel
                        key={slot.key}
                        slotId={slot.key}
                        locale={locale}
                        priorityLabel={locale === 'ja' ? slot.labelJa ?? slot.label : slot.label}
                        className="min-h-[18rem]"
                        imageClassName=""
                      />
                    ))}
                  </div>
                ) : null}
              </div>
            </SectionBlock>
          ) : null}

          {interactiveNode ? <div className="panel-fade">{interactiveNode}</div> : null}

          {takeaway ? <KeyTakeawayBox text={takeaway} locale={locale} /> : null}

          {sourceNote || firstImageSourceNote || inheritedSourceNote ? (
            <div className="px-2 pt-1 text-[12px] leading-6 text-white/38">
              {sourceNote ?? firstImageSourceNote ?? inheritedSourceNote}
            </div>
          ) : null}
        </>
      )}

      <div className="soft-divider mt-auto flex flex-col gap-3 border-t px-2 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[1.02rem] leading-7 text-slate-500">{copy.footer}</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onPrevious}
            disabled={!hasPrevious}
            className="glass-button w-full rounded-full px-5 py-3 text-[1rem] font-semibold text-slate-100 sm:w-auto"
          >
            {copy.previous}
          </button>
          <button
            type="button"
            onClick={onNext}
            disabled={!hasNext}
            className="glass-button glass-button-primary w-full rounded-full px-5 py-3 text-[1rem] font-semibold text-white sm:w-auto"
          >
            {copy.next}
          </button>
        </div>
      </div>
    </section>
  )
}
