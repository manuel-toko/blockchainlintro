import type { Chapter, Locale } from '../types'

interface ChapterNavigatorProps {
  chapters: Chapter[]
  activeIndex: number
  onSelect: (index: number) => void
  locale: Locale
  compact?: boolean
}

const shortTitles: Record<string, { en: string; ja: string }> = {
  'trust-crisis': { en: 'Trust Crisis', ja: '信頼危機' },
  'trust-problem': { en: 'Trust Problem', ja: '信頼問題' },
  'hash-fundamentals': { en: 'Hash Basics', ja: 'ハッシュ基礎' },
  'hash-playground': { en: 'Hash Demo', ja: 'ハッシュ実演' },
  'blocks-and-linking': { en: 'Blocks & Links', ja: 'ブロック連結' },
  'tamper-propagation': { en: 'Tamper Spread', ja: '改ざん伝播' },
  'mining-consensus': { en: 'Mining & Consensus', ja: 'マイニングと合意' },
  'keys-and-signatures': { en: 'Keys & Signatures', ja: '鍵と署名' },
  limitations: { en: 'Why DPP Matters', ja: 'DPPの必要性' },
  'what-is-dpp': { en: 'What Is DPP?', ja: 'DPPとは何か' },
  architecture: { en: 'Architecture', ja: 'アーキテクチャ' },
  'process-flow': { en: 'Lifecycle Flow', ja: '処理フロー' },
  governance: { en: 'FSM / SBT Governance', ja: 'FSM・SBT統制' },
}

export function ChapterNavigator({
  chapters,
  activeIndex,
  onSelect,
  locale,
  compact = false,
}: ChapterNavigatorProps) {
  const visibleStepCount = Math.max(chapters.length - 1, 1)
  const copy =
    locale === 'ja'
      ? {
          outline: '\u76ee\u6b21',
          chapterUnit: '\u7ae0',
        }
      : {
          outline: 'Outline',
          chapterUnit: 'chapters',
        }

  return (
    <div className="flex h-full min-h-0 flex-col">
      {!compact ? (
        <div className="pb-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-slate-500">
            {copy.outline}
          </p>
          <div className="soft-divider mt-4 border-t pt-4">
            <p className="text-[1.06rem] font-medium text-white/86">
              {visibleStepCount} {copy.chapterUnit}
            </p>
          </div>
        </div>
      ) : null}

      <nav
        className={[
          'flex flex-1 min-h-0 flex-col overflow-y-auto pr-1',
          compact ? 'gap-2.5' : 'gap-2.5',
        ].join(' ')}
        aria-label="Tutorial chapters"
      >
        {chapters.map((chapter, index) => {
          const isActive = index === activeIndex
          const isCompleted = index < activeIndex

          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => onSelect(index)}
              title={locale === 'ja' ? chapter.titleJa ?? chapter.title : chapter.title}
              className={[
                'group relative overflow-hidden text-left transition duration-200',
                isActive
                  ? 'bg-[#1DB954]/06 text-white backdrop-blur-[12px]'
                  : isCompleted
                    ? 'bg-white/[0.01] text-white/88 backdrop-blur-[10px] hover:bg-white/[0.02]'
                    : 'bg-transparent text-white/82 hover:bg-white/[0.018] hover:backdrop-blur-[10px]',
                compact ? 'flex min-h-[58px] items-center justify-center rounded-[0.95rem] px-2 py-3' : 'rounded-[1rem] px-2 py-3',
              ].join(' ')}
            >
              <span
                className={[
                  'pointer-events-none absolute inset-0 rounded-[inherit] transition duration-200',
                  isActive
                    ? 'shadow-[inset_2px_0_0_0_rgba(29,185,84,0.95)]'
                    : isCompleted
                      ? 'shadow-[inset_1px_0_0_0_rgba(255,255,255,0.05)]'
                      : 'shadow-none',
                ].join(' ')}
              />
              {!compact ? (
                <span
                  className={[
                    'absolute inset-y-4 left-0 w-[3px] rounded-full transition',
                    isActive
                      ? 'bg-[#1DB954] shadow-[0_0_14px_rgba(29,185,84,0.48)]'
                      : 'bg-transparent group-hover:bg-white/20',
                  ].join(' ')}
                />
              ) : null}
              <div className={['relative flex', compact ? 'items-center justify-center' : 'items-center gap-3'].join(' ')}>
                <span
                  className={[
                    'flex shrink-0 items-center justify-center rounded-full text-xs font-semibold',
                    compact ? 'h-9 w-9 bg-white/[0.03]' : 'mt-0.5 h-9 w-9 bg-white/[0.03]',
                    isActive
                      ? 'bg-[#1DB954]/16 text-[#c8ffd9]'
                      : isCompleted
                        ? 'bg-white/[0.05] text-white/86'
                        : 'text-slate-300',
                  ].join(' ')}
                >
                  {index}
                </span>
                {!compact ? (
                  <span className="min-w-0 flex-1">
                    <span className="block truncate pr-6 text-[1.14rem] font-semibold leading-8 text-white/96">
                      {(locale === 'ja'
                        ? shortTitles[chapter.id]?.ja ?? chapter.titleJa ?? chapter.title
                        : shortTitles[chapter.id]?.en ?? chapter.title)}
                    </span>
                  </span>
                ) : null}
                {!compact ? (
                  <span
                    className={[
                      'absolute right-0 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full transition',
                      isActive
                        ? 'bg-[#1DB954] shadow-[0_0_14px_rgba(29,185,84,0.65)]'
                        : isCompleted
                          ? 'bg-white/42'
                          : 'bg-white/18 group-hover:bg-white/28',
                    ].join(' ')}
                  />
                ) : null}
              </div>
            </button>
          )
        })}
      </nav>
    </div>
  )
}
