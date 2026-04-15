import type { Locale } from '../types'

export function NarrativeIntroChapter({ locale = 'en' }: { locale?: Locale }) {
  const copy =
    locale === 'ja'
      ? {
          scene: '危機 / Trust Shock',
          question: '一つの中央台帳だけを皆が信じているとき、その信頼が崩れたら何が起こるのか。',
          bridge:
            '唯一の記録が信用できなくなった瞬間、参加者は同じ問いに向き合う。いったい誰が、履歴の正しさを決めるのか。',
          lead:
            '取り付け騒ぎ、口座凍結、単一プラットフォーム障害は、単なる運用トラブルではない。ひとつの管理主体だけに依存した記録モデルの弱さが、ここで一気に露わになる。',
          revealLabel: 'Centralized weakness',
          reveal:
            'もし一つの主体だけが唯一の正しい記録を管理するなら、他の全員はその主体の正確さ、可用性、公平性に依存せざるを得ない。',
          transition:
            'このあと登場するブロックチェーンは、そうした深い信頼問題に向き合うための一つの設計回答として理解すると分かりやすい。',
        }
      : {
          scene: 'Crisis / Trust Shock',
          question:
            'When everyone depends on one central ledger, what happens when trust in that ledger suddenly collapses?',
          bridge:
            'The moment the only accepted record stops feeling reliable, every participant starts asking the same question: who decides what history is true?',
          lead:
            'A bank run, a frozen account platform, or a single-ledger dispute is not just an operational failure. It exposes the structural weakness of centralized trust: one accepted history is being guarded by one authority.',
          revealLabel: 'Centralized weakness',
          reveal:
            'If one actor controls the only accepted record, everyone else becomes dependent on that actor’s correctness, availability, and fairness.',
          transition:
            'Blockchain appears later as one response to that deeper trust problem, not as an isolated technology introduced for its own sake.',
        }

  return (
    <div className="panel-fade space-y-6 px-2 py-4 sm:px-4 sm:py-6">
      <section className="intro-stage stage-surface relative overflow-hidden rounded-[2.8rem] px-7 py-10 sm:px-10 sm:py-14 xl:min-h-[39rem] xl:px-14 xl:py-16">
        <div className="intro-stage__glow" aria-hidden="true" />
        <div className="intro-stage__grid" aria-hidden="true" />

        <div className="intro-copy relative z-[1] flex min-h-[23rem] flex-col justify-center xl:min-h-[31rem]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.34em] text-slate-500">{copy.scene}</p>
          <h2 className="intro-question mt-8 w-full max-w-none text-[3.5rem] font-semibold leading-[0.9] tracking-[-0.075em] text-white sm:text-[4.95rem] xl:text-[6.5rem] 2xl:text-[7.2rem]">
            {copy.question}
          </h2>
          <div className="mt-10 max-w-[42rem] border-l border-white/10 pl-5 sm:pl-6">
            <p className="text-[1.04rem] leading-8 text-slate-200/82 sm:text-[1.12rem]">{copy.bridge}</p>
          </div>
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.02fr_0.98fr]">
        <div className="stage-surface rounded-[2rem] px-6 py-6 sm:px-8 sm:py-7">
          <p className="max-w-[38rem] text-[1.08rem] leading-8 text-slate-200/90 sm:text-[1.16rem]">{copy.lead}</p>
        </div>

        <div className="focus-surface rounded-[2rem] px-6 py-6 sm:px-8 sm:py-7">
          <p className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[#8ff0ba]">{copy.revealLabel}</p>
          <p className="mt-4 max-w-[32rem] text-[1.1rem] font-medium leading-8 text-white/95 sm:text-[1.18rem]">
            {copy.reveal}
          </p>
          <div className="soft-divider mt-5 border-t border-white/8 pt-4">
            <p className="max-w-[29rem] text-[0.98rem] leading-7 text-slate-300 sm:text-[1.02rem]">{copy.transition}</p>
          </div>
        </div>
      </section>
    </div>
  )
}
