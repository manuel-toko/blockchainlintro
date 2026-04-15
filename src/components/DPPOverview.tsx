import type { Locale } from '../types'

const dppDataDomains = {
  en: [
    {
      title: 'Manufacturing and origin',
      text: 'Materials, product identity, batch information, and origin-related evidence establish the first trustworthy record.',
    },
    {
      title: 'Use and maintenance',
      text: 'Service events, ownership context, repair history, and compliance checks describe what happened after the product entered circulation.',
    },
    {
      title: 'Recovery and end-of-life',
      text: 'Reuse, dismantling, recycling, or disposal decisions close the lifecycle and make resource-circulation claims auditable.',
    },
  ],
  ja: [
    {
      title: '製造情報と由来',
      text: '材料情報、製品識別子、ロット情報、由来に関する証跡は、最初の信頼できる記録を形成する。',
    },
    {
      title: '使用と保守',
      text: 'サービス履歴、所有情報、修理履歴、適合性確認は、製品が流通した後に何が起きたかを説明する。',
    },
    {
      title: '回収と終末処理',
      text: '再利用、解体、リサイクル、廃棄の判断はライフサイクルを閉じ、循環利用に関する主張を監査可能にする。',
    },
  ],
} as const

const comparisonRows = {
  en: [
    {
      heading: 'What the DPP is',
      body: 'A readable lifecycle information passport that multiple stakeholders can inspect and extend over time.',
    },
    {
      heading: 'What blockchain adds',
      body: 'Traceability, tamper resistance, and audit-oriented integrity protection for selected snapshots or proofs.',
    },
    {
      heading: 'What blockchain does not replace',
      body: 'Lifecycle semantics, rich product metadata, and actor-specific update rules still belong to the wider DPP system.',
    },
  ],
  ja: [
    {
      heading: 'DPP とは何か',
      body: '複数の利害関係者が閲覧し、時間の経過とともに拡張できる、可読性の高いライフサイクル情報パスポートである。',
    },
    {
      heading: 'ブロックチェーンが加える価値',
      body: '重要なスナップショットや証明に対して、追跡可能性、改ざん耐性、監査向けの完全性保護を与える。',
    },
    {
      heading: 'ブロックチェーンが代替しないもの',
      body: 'ライフサイクルの意味付け、豊富な製品メタデータ、主体ごとの更新ルールは、依然として DPP 全体の仕組みに属する。',
    },
  ],
} as const

export function DPPOverview({ locale = 'en' }: { locale?: Locale }) {
  const copy =
    locale === 'ja'
      ? {
          eyebrow: 'DPP の概念',
          title: 'DPP は単なるラベルや QR コードではなく、構造化されたライフサイクル記録である。',
          intro:
            'DPP の目的は、製品の識別、ライフサイクルイベント、主体ごとの責任を、一つの解釈可能な記録として結び付けることにある。人間が読める形を保ちながら、信頼性検証も支えなければならない。',
          relevance: 'ブロックチェーンとの関係',
          note:
            '本論文では、ブロックチェーンを DPP アーキテクチャ内部の信頼レイヤーとして位置付ける。監査可能性と改ざん耐性は向上するが、それ自体がライフサイクルの合法性、権限制御、豊かな製品意味論を定義するわけではない。',
        }
      : {
          eyebrow: 'DPP concept',
          title: 'A DPP is a structured lifecycle record, not merely a label or QR code.',
          intro:
            'The passport exists to connect product identity, lifecycle events, and stakeholder responsibility into one interpretable record. It should remain readable to humans while still supporting trust-oriented verification mechanisms.',
          relevance: 'Blockchain relevance',
          note:
            'In this thesis, blockchain is treated as a trust layer inside the DPP architecture. It improves auditability and tamper resistance, but it does not itself define lifecycle legality, role governance, or rich product semantics.',
        }

  const domains = dppDataDomains[locale]
  const rows = comparisonRows[locale]

  return (
    <div className="grid gap-6 xl:grid-cols-[1.02fr_0.98fr]">
      <div className="stage-surface rounded-[2rem] p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">{copy.eyebrow}</p>
        <h3 className="mt-3 text-2xl font-semibold text-white">{copy.title}</h3>
        <p className="mt-3 text-sm leading-7 text-slate-300">{copy.intro}</p>

        <div className="mt-6 space-y-3">
          {domains.map((domain) => (
            <div key={domain.title} className="flat-section rounded-[1.45rem] px-5 py-5">
              <h4 className="text-lg font-semibold text-white">{domain.title}</h4>
              <p className="mt-3 text-sm leading-7 text-slate-300">{domain.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="focus-surface rounded-[2rem] p-6 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">{copy.relevance}</p>
          <div className="mt-4 space-y-0">
            {rows.map((row, index) => (
              <div
                key={row.heading}
                className={['status-row px-1 py-4', index === 0 ? 'border-t-0 pt-0' : ''].join(' ')}
              >
                <p className="text-base font-semibold text-white">{row.heading}</p>
                <p className="mt-2 text-sm leading-7 text-slate-300">{row.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="info-strip rounded-[1.5rem] border border-amber-300/18 bg-amber-400/[0.07] px-5 py-5 text-sm leading-7 text-amber-50">
          {copy.note}
        </div>
      </div>
    </div>
  )
}
