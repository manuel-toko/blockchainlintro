import type { Locale } from '../types'

interface KeyTakeawayBoxProps {
  text: string
  locale?: Locale
}

export function KeyTakeawayBox({ text, locale = 'en' }: KeyTakeawayBoxProps) {
  return (
    <div className="panel-fade px-2 sm:px-4">
      <div className="info-strip rounded-[1.7rem] border border-cyan-300/16 bg-cyan-400/[0.06] px-5 py-5 text-white sm:px-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-cyan-100">
          {locale === 'ja' ? '重要ポイント' : 'Key takeaway'}
        </p>
        <p className="mt-3 text-sm leading-7 text-cyan-50">{text}</p>
      </div>
    </div>
  )
}
