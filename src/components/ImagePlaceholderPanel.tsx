import type { Locale } from '../types'

interface ImagePlaceholderPanelProps {
  label: string
  caption: string
  hintPath?: string
  className?: string
  locale?: Locale
}

export function ImagePlaceholderPanel({
  label,
  caption,
  hintPath,
  className = '',
  locale = 'en',
}: ImagePlaceholderPanelProps) {
  return (
    <div
      className={[
        'glass-panel rounded-[2rem] p-5 text-slate-200',
        'shadow-[0_24px_60px_-42px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,255,255,0.08)]',
        className,
      ].join(' ')}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">{label}</p>
      <div className="mt-4 flex min-h-[14rem] items-center justify-center rounded-[1.6rem] border border-dashed border-white/14 bg-black/20 px-6 py-8 text-center">
        <div className="max-w-sm">
          <p className="text-lg font-semibold text-white">
            {locale === 'ja' ? '画像挿入フレーム' : 'Image insertion frame'}
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-300">{caption}</p>
        </div>
      </div>
      {hintPath ? (
        <div className="mt-4 rounded-[1.3rem] border border-white/8 bg-black/18 px-4 py-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
            {locale === 'ja' ? '今後の画像パス' : 'Future path'}
          </p>
          <p className="mt-2 break-all font-mono text-sm text-slate-200">{hintPath}</p>
        </div>
      ) : null}
    </div>
  )
}
