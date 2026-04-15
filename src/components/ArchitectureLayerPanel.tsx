import type { ThesisArchitectureLayer } from '../types'

interface ArchitectureLayerPanelProps {
  layer: ThesisArchitectureLayer
  active: boolean
  onSelect: () => void
  className?: string
  eyebrow?: string
}

export function ArchitectureLayerPanel({
  layer,
  active,
  onSelect,
  className = '',
  eyebrow = 'Layer',
}: ArchitectureLayerPanelProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={[
        'relative z-10 w-full rounded-[1rem] px-4 py-4 text-left transition duration-300',
        className,
        active
          ? 'bg-[#1DB954]/10 text-white shadow-[inset_2px_0_0_0_rgba(29,185,84,0.96)]'
          : 'bg-transparent text-slate-200 hover:bg-white/[0.025]',
      ].join(' ')}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">{eyebrow}</p>
      <p className="mt-2 text-[1.08rem] font-semibold">{layer.shortLabel}</p>
      <p className="mt-2 line-clamp-3 text-[0.95rem] leading-7 text-slate-300">{layer.summary}</p>
    </button>
  )
}
