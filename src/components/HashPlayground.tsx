import { useEffect, useMemo, useState } from 'react'
import type { Locale } from '../types'
import { sha256Text, shortenHash } from '../utils/hash'

const presets = [
  ['apple', 'applf'],
  ['Product A', 'Product A.'],
  ['Passport-123', 'Passport-124'],
] as const

export function HashPlayground({ locale = 'en' }: { locale?: Locale }) {
  const [leftInput, setLeftInput] = useState('apple')
  const [rightInput, setRightInput] = useState('applf')
  const [leftHash, setLeftHash] = useState('')
  const [rightHash, setRightHash] = useState('')

  useEffect(() => {
    let cancelled = false

    const updateHashes = async () => {
      const [leftResult, rightResult] = await Promise.all([sha256Text(leftInput), sha256Text(rightInput)])

      if (!cancelled) {
        setLeftHash(leftResult)
        setRightHash(rightResult)
      }
    }

    void updateHashes()

    return () => {
      cancelled = true
    }
  }, [leftInput, rightInput])

  const inputDifferenceCount = useMemo(() => countDifferences(leftInput, rightInput), [leftInput, rightInput])
  const hashDifferenceCount = useMemo(() => countDifferences(leftHash, rightHash), [leftHash, rightHash])

  const copy =
    locale === 'ja'
      ? {
          try: '比較',
          inputA: '入力 A',
          inputB: '入力 B',
          guide: 'ハッシュの読み方',
          changedPositions: `64 桁中 ${hashDifferenceCount} 箇所が変化`,
          changedBody:
            '入力の差がわずかでも、ハッシュ出力は大きく変わる。この性質が改ざん検知に有効である。',
          oneWay: '一方向関数',
          oneWayBody:
            'ハッシュ計算は順方向には容易だが、ハッシュ値だけから元の入力を復元することはできない。',
          tamper: '改ざん検知',
          tamperBody:
            '保存データが変更されると、再計算したハッシュも変わる。これにより、不正な編集を素早く検出できる。',
          inputDiff: '入力の差分',
          hashDiff: 'ハッシュの差分',
          changedChars: `${inputDifferenceCount} 文字位置が変化`,
          changedHex: `${hashDifferenceCount} 箇所の16進位置が変化`,
          hashA: 'ハッシュ A',
          hashB: 'ハッシュ B',
          diff: '差分強調',
          presenter:
            '発表では、まず入力差分がごく小さいことを示し、その後ハッシュ側で多くの位置が変化することを見せると分かりやすい。',
          hashOutput: 'ハッシュ出力',
        }
      : {
          try: 'Try',
          inputA: 'Input A',
          inputB: 'Input B',
          guide: 'Hash reading guide',
          changedPositions: `changed hash positions out of ${leftHash.length || 64}`,
          changedBody:
            'A tiny input change can create a dramatically different hash output.',
          oneWay: 'One-way function',
          oneWayBody:
            'Hashing is easy to compute in the forward direction, but the hash alone is not enough to reconstruct the original input.',
          tamper: 'Tamper detection',
          tamperBody:
            'If the stored data changes, the recalculated hash changes too. That gives you a fast way to detect unauthorized edits.',
          inputDiff: 'Input difference',
          hashDiff: 'Hash difference',
          changedChars: `${inputDifferenceCount} changed character position${inputDifferenceCount === 1 ? '' : 's'}`,
          changedHex: `${hashDifferenceCount} changed hex position${hashDifferenceCount === 1 ? '' : 's'}`,
          hashA: 'Hash A',
          hashB: 'Hash B',
          diff: 'diff highlight',
          presenter:
            'Presenter shortcut: first show that the two inputs differ by almost nothing, then point to the hash panel where many positions light up. That is the core reason hashes are useful for integrity checks.',
          hashOutput: 'Hash output',
        }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {presets.map(([left, right]) => (
          <button
            key={`${left}-${right}`}
            type="button"
            onClick={() => {
              setLeftInput(left)
              setRightInput(right)
            }}
            className="glass-button rounded-full px-4 py-2 text-sm font-medium text-slate-100 hover:border-cyan-300/30 hover:text-white"
          >
            {copy.try}: {left} / {right}
          </button>
        ))}
      </div>

      <section className="stage-surface rounded-[2rem] p-5 sm:p-6">
        <div className="grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
          <div className="grid gap-4 lg:grid-cols-2">
            <HashCard label={copy.inputA} value={leftInput} hash={leftHash} onChange={setLeftInput} hashOutputLabel={copy.hashOutput} />
            <HashCard label={copy.inputB} value={rightInput} hash={rightHash} onChange={setRightInput} hashOutputLabel={copy.hashOutput} />
          </div>

          <div className="focus-surface rounded-[1.7rem] p-5 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#A1A1A6]">{copy.guide}</p>
            <p className="mt-3 text-3xl font-semibold">{hashDifferenceCount}</p>
            <p className="mt-2 text-sm leading-7 text-slate-300">
              {copy.changedPositions}. {copy.changedBody}
            </p>

            <div className="mt-5 space-y-3">
              <InfoCard title={copy.oneWay} text={copy.oneWayBody} tone="sky" />
              <InfoCard title={copy.tamper} text={copy.tamperBody} tone="emerald" />
            </div>
          </div>
        </div>
      </section>

      <section className="stage-surface rounded-[2rem] p-5 sm:p-6">
        <div className="grid gap-5 lg:grid-cols-2">
          <ComparisonPanel
            title={copy.inputDiff}
            description={copy.changedChars}
            leftLabel={copy.inputA}
            rightLabel={copy.inputB}
            leftValue={leftInput}
            rightValue={rightInput}
            diffLabel={copy.diff}
          />
          <ComparisonPanel
            title={copy.hashDiff}
            description={copy.changedHex}
            leftLabel={copy.hashA}
            rightLabel={copy.hashB}
            leftValue={leftHash}
            rightValue={rightHash}
            diffLabel={copy.diff}
            mono
          />
        </div>
      </section>

      <div className="info-strip rounded-[1.4rem] px-5 py-4 text-sm leading-7 text-slate-300">{copy.presenter}</div>
    </div>
  )
}

interface HashCardProps {
  label: string
  value: string
  hash: string
  onChange: (value: string) => void
  hashOutputLabel: string
}

function HashCard({ label, value, hash, onChange, hashOutputLabel }: HashCardProps) {
  return (
    <div className="flat-section rounded-[1.5rem] p-5">
      <label className="block text-sm font-semibold text-white">{label}</label>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={3}
        className="glass-input mt-3 min-h-[6rem] w-full resize-none px-4 py-3 text-white outline-none transition"
      />

      <div className="mt-5 rounded-[1.35rem] border border-white/6 bg-[#1C1C1E] p-4 text-slate-100">
        <p className="text-xs uppercase tracking-[0.2em] text-[#A1A1A6]">{hashOutputLabel}</p>
        <p className="mt-2 break-all font-mono text-sm text-white">{shortenHash(hash, 16, 12)}</p>
        <p className="mt-3 break-all font-mono text-xs text-[#A1A1A6]">{hash}</p>
      </div>
    </div>
  )
}

interface InfoCardProps {
  title: string
  text: string
  tone: 'sky' | 'emerald'
}

function InfoCard({ title, text, tone }: InfoCardProps) {
  const toneClass =
    tone === 'sky'
      ? 'border-cyan-300/24 bg-cyan-400/[0.08] text-cyan-50'
      : 'border-emerald-300/24 bg-emerald-500/[0.08] text-emerald-50'

  return (
    <div className={`info-strip rounded-[1.4rem] border px-4 py-4 ${toneClass}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.24em]">{title}</p>
      <p className="mt-3 text-sm leading-7">{text}</p>
    </div>
  )
}

interface ComparisonPanelProps {
  title: string
  description: string
  leftLabel: string
  rightLabel: string
  leftValue: string
  rightValue: string
  diffLabel: string
  mono?: boolean
}

function ComparisonPanel({
  title,
  description,
  leftLabel,
  rightLabel,
  leftValue,
  rightValue,
  diffLabel,
  mono = false,
}: ComparisonPanelProps) {
  return (
    <div className="flat-section rounded-[1.5rem] p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#A1A1A6]">{title}</p>
      <div className="mt-2 flex items-center justify-between gap-3">
        <p className="text-lg font-semibold text-white">{description}</p>
        <span className="chip px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">{diffLabel}</span>
      </div>
      <div className="mt-5 space-y-4">
        <DiffRow label={leftLabel} value={leftValue} comparisonValue={rightValue} mono={mono} />
        <DiffRow label={rightLabel} value={rightValue} comparisonValue={leftValue} mono={mono} />
      </div>
    </div>
  )
}

interface DiffRowProps {
  label: string
  value: string
  comparisonValue: string
  mono: boolean
}

function DiffRow({ label, value, comparisonValue, mono }: DiffRowProps) {
  const tokens = useMemo(() => buildDiffTokens(value, comparisonValue), [value, comparisonValue])

  return (
    <div className="status-row pt-4 first:border-t-0 first:pt-0">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A1A1A6]">{label}</p>
      <div
        className={[
          'mt-2 flex min-h-16 flex-wrap gap-1 rounded-[1.2rem] border border-white/6 bg-[#1C1C1E] px-3 py-3',
          mono ? 'font-mono text-[11px]' : 'text-sm text-slate-200',
        ].join(' ')}
      >
        {tokens.map((token, index) => (
          <span
            key={`${label}-${index}-${token.character}`}
            className={[
              'rounded px-1 py-0.5 transition',
              token.changed
                ? 'bg-amber-300/80 text-slate-950 shadow-[0_0_18px_rgba(252,211,77,0.28)]'
                : 'bg-transparent text-slate-500',
            ].join(' ')}
          >
            {token.character}
          </span>
        ))}
      </div>
    </div>
  )
}

function buildDiffTokens(value: string, comparisonValue: string) {
  const length = Math.max(value.length, comparisonValue.length, 1)

  return Array.from({ length }, (_, index) => {
    const character = value[index] ?? ''
    const compareCharacter = comparisonValue[index] ?? ''

    return {
      character: formatCharacter(character),
      changed: character !== compareCharacter,
    }
  })
}

function countDifferences(left: string, right: string) {
  const length = Math.max(left.length, right.length)
  let count = 0

  for (let index = 0; index < length; index += 1) {
    if ((left[index] ?? '') !== (right[index] ?? '')) {
      count += 1
    }
  }

  return count
}

function formatCharacter(character: string) {
  if (character === '') {
    return '[]'
  }

  if (character === ' ') {
    return '_'
  }

  return character
}
