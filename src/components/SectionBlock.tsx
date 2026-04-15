import type { ReactNode } from 'react'

interface SectionBlockProps {
  title: string
  children: ReactNode
  className?: string
}

export function SectionBlock({ title, children, className = '' }: SectionBlockProps) {
  return (
    <section className={['panel-fade px-2 sm:px-4', className].join(' ')}>
      <div className="soft-divider border-t border-white/8 pt-6">
        <p className="text-[12px] font-semibold uppercase tracking-[0.3em] text-slate-500">
          {title}
        </p>
        <div className="mt-5">{children}</div>
      </div>
    </section>
  )
}
