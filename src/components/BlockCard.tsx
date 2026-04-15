import type { BlockData, Locale } from '../types'
import { shortenHash } from '../utils/hash'

interface BlockCardProps {
  block: BlockData
  editable?: boolean
  onChange?: (value: string) => void
  label?: string
  tone?: 'neutral' | 'valid' | 'focus' | 'affected' | 'invalid'
  footer?: string
  onSelect?: () => void
  locale?: Locale
}

const toneClasses: Record<NonNullable<BlockCardProps['tone']>, string> = {
  neutral:
    'border-white/12 bg-[#1C1C1E]/92 shadow-[0_58px_120px_-64px_rgba(0,0,0,0.98),0_26px_48px_-28px_rgba(0,0,0,0.84)]',
  valid:
    'border-emerald-400/24 bg-[#1C1C1E]/92 shadow-[0_58px_120px_-64px_rgba(0,0,0,0.98),0_26px_48px_-28px_rgba(0,0,0,0.84)]',
  focus:
    'border-cyan-300/34 bg-[#1C1C1E]/94 shadow-[0_0_0_1px_rgba(103,232,249,0.1),0_62px_128px_-66px_rgba(0,0,0,0.99),0_28px_54px_-30px_rgba(0,0,0,0.88)]',
  affected:
    'border-amber-300/24 bg-[#1C1C1E]/92 shadow-[0_58px_120px_-64px_rgba(0,0,0,0.98),0_26px_48px_-28px_rgba(0,0,0,0.84)]',
  invalid:
    'border-rose-400/28 bg-[#1C1C1E]/92 shadow-[0_58px_120px_-64px_rgba(0,0,0,0.99),0_26px_48px_-28px_rgba(0,0,0,0.86)]',
}

export function BlockCard({
  block,
  editable = false,
  onChange,
  label,
  tone = block.isValid === false ? 'invalid' : 'neutral',
  footer,
  onSelect,
  locale = 'en',
}: BlockCardProps) {
  const isInteractive = Boolean(onSelect)
  const isElevated = isInteractive || editable
  const copy =
    locale === 'ja'
      ? {
          block: 'ブロック',
          entry: '台帳エントリ',
          data: 'データ',
          previousHash: '前のハッシュ',
          currentHash: '現在のハッシュ',
        }
      : {
          block: 'Block',
          entry: 'Ledger entry',
          data: 'Data',
          previousHash: 'Previous hash',
          currentHash: 'Current hash',
        }

  return (
    <article
      role={isInteractive ? 'button' : undefined}
      tabIndex={isInteractive ? 0 : undefined}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (!isInteractive) {
          return
        }

        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onSelect?.()
        }
      }}
      className={[
        'relative overflow-hidden rounded-[2rem] border-2 p-5 backdrop-blur-[18px] transition-[transform,box-shadow,border-color] duration-300 will-change-transform',
        toneClasses[tone],
        isElevated ? 'hover:-translate-y-1.5 hover:scale-[1.01] hover:border-white/28 hover:shadow-[0_74px_144px_-72px_rgba(0,0,0,1),0_30px_58px_-30px_rgba(0,0,0,0.9)]' : '',
        isInteractive ? 'cursor-pointer' : '',
      ].join(' ')}
    >
      <span className="pointer-events-none absolute inset-x-5 bottom-[-24px] h-16 rounded-full bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.58),rgba(0,0,0,0.18)_46%,transparent_76%)] blur-xl" />
      <span className="pointer-events-none absolute inset-x-4 bottom-0 h-12 bg-[linear-gradient(180deg,transparent,rgba(0,0,0,0.18)_58%,rgba(0,0,0,0.34))]" />
      <span className="pointer-events-none absolute inset-[1px] rounded-[calc(2rem-2px)] border border-white/6" />
      <span className="pointer-events-none absolute inset-x-6 top-0 h-10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),transparent)] opacity-70" />
      <span
        className={[
          'pointer-events-none absolute inset-x-6 top-0 h-px',
          tone === 'focus'
            ? 'bg-cyan-200/90'
            : tone === 'valid'
              ? 'bg-emerald-200/70'
              : tone === 'affected'
                ? 'bg-amber-200/70'
                : tone === 'invalid'
                  ? 'bg-rose-200/75'
                  : 'bg-white/35',
        ].join(' ')}
      />
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A1A1A6]">
            {copy.block} {block.index}
          </p>
          <h3 className="mt-1 text-xl font-semibold text-white">{copy.entry}</h3>
        </div>
        {label ? (
          <span className="chip bg-white/[0.08] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
            {label}
          </span>
        ) : null}
      </div>

      <div className="mt-4 space-y-4 text-sm text-slate-200">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A1A1A6]">{copy.data}</p>
          {editable && onChange ? (
            <textarea
              value={block.data}
              onChange={(event) => onChange(event.target.value)}
              rows={3}
              className="glass-input mt-2 min-h-[5.5rem] w-full resize-none px-4 py-3 text-white outline-none transition"
            />
          ) : (
            <p className="mt-2 rounded-[1.4rem] border border-white/6 bg-[#1C1C1E] px-4 py-3 text-slate-100">
              {block.data}
            </p>
          )}
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <Field label={copy.previousHash} value={block.previousHash} emphasis={tone === 'invalid'} />
          <Field
            label={copy.currentHash}
            value={block.hash}
            emphasis={tone === 'focus' || tone === 'affected'}
          />
        </div>
      </div>

      {footer ? (
        <div className="info-strip mt-4 rounded-[1.35rem] px-4 py-3 text-sm text-slate-300">
          {footer}
        </div>
      ) : null}
    </article>
  )
}

interface FieldProps {
  label: string
  value: string
  emphasis?: boolean
}

function Field({ label, value, emphasis = false }: FieldProps) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A1A1A6]">{label}</p>
      <div
        className={[
          'mt-2 rounded-[1.35rem] border border-white/6 bg-[#1C1C1E] px-4 py-3',
          emphasis ? 'ring-2 ring-cyan-300/55 ring-offset-2 ring-offset-transparent' : '',
        ].join(' ')}
      >
        <p className="break-all font-mono text-xs font-semibold text-white">
          {value === 'GENESIS' ? value : shortenHash(value, 16, 10)}
        </p>
        {value !== 'GENESIS' ? (
          <p className="mt-2 break-all font-mono text-[11px] text-[#A1A1A6]">{value}</p>
        ) : null}
      </div>
    </div>
  )
}
