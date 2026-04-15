interface ExplanationCardProps {
  title: string
  body: string
}

export function ExplanationCard({ title, body }: ExplanationCardProps) {
  return (
    <div className="stage-surface rounded-[1.7rem] px-5 py-5 sm:px-6">
      <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-cyan-200">
        Section
      </p>
      <h3 className="mt-3 text-xl font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-300">{body}</p>
    </div>
  )
}
