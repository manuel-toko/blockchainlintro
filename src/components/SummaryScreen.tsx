import { ChapterImage } from './ChapterImage'

export function SummaryScreen() {
  const takeaways = [
    'Hashing creates a fingerprint, so even a tiny edit changes the output.',
    'Blockchain works by linking blocks through those fingerprints and by attaching real cost to consensus.',
    'Sybil resistance matters because fake identities should not be enough to seize control.',
    'Public/private keys make ownership equal to signature capability.',
    'Tampering propagates because later blocks depend on earlier hashes.',
    'A DPP needs lifecycle logic, roles, and readable product data on top of integrity.',
  ]

  return (
    <div className="space-y-6">
      <div className="stage-surface grid gap-5 rounded-[2rem] p-5 xl:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">
            Closing takeaways
          </p>
          <div className="mt-4 space-y-0">
            {takeaways.map((takeaway, index) => (
              <div key={takeaway} className={['status-row flex gap-4 py-3 text-sm leading-7 text-slate-200', index === 0 ? 'border-t-0 pt-0' : ''].join(' ')}>
                <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-300/[0.12] text-xs font-semibold text-cyan-100">
                  {index + 1}
                </span>
                <span>{takeaway}</span>
              </div>
            ))}
          </div>
          <div className="info-strip mt-6 rounded-[1.5rem] px-5 py-5 text-sm leading-7 text-slate-200">
            The final message for the audience is simple: blockchain secures integrity with hashes,
            computational cost, consensus, and signatures. A usable DPP still needs lifecycle rules,
            permissions, and structured product information around that trust layer.
          </div>
        </div>
        <ChapterImage chapterId="summary" className="min-h-[16rem]" imageClassName="h-[16rem]" />
      </div>

      <div className="info-strip rounded-[1.5rem] px-5 py-5 text-sm leading-7 text-slate-300">
        Presenter close: revisit the architecture chapter if the audience asks why data is not
        stored fully on-chain. That view makes the system boundaries explicit.
      </div>
    </div>
  )
}
