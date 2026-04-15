import { useState } from 'react'
import { thesisProcessSteps } from '../data/systemModel'
import type { Locale } from '../types'

const accentClasses = {
  sky: 'border-cyan-300/28 bg-cyan-400/[0.08] text-cyan-50',
  emerald: 'border-emerald-300/28 bg-emerald-500/[0.08] text-emerald-50',
  amber: 'border-amber-300/28 bg-amber-400/[0.08] text-amber-50',
  violet: 'border-violet-300/28 bg-violet-400/[0.08] text-violet-50',
  slate: 'border-white/12 bg-white/[0.04] text-slate-100',
} as const

const processCopy = {
  en: {
    eyebrow: 'Operational process',
    title: 'The thesis system evaluates a lifecycle event before it becomes trusted history.',
    badge: 'Stepper',
    activeStep: 'Active step',
    why: 'Why this step matters',
    outputs: 'Typical outputs',
    whyByStep: {
      trigger:
        'The system begins with a claimed event. If the claim is weak, everything after it becomes questionable.',
      'pre-check':
        'This prevents physically inconsistent or suspicious events from entering the trusted path without review.',
      scoring: 'Trust scoring makes the passport evaluative, not merely descriptive.',
      execution: 'FSM and permissions turn policy into enforceable system behavior.',
      'metadata-update':
        'Metadata synchronization preserves a durable audit trail that others can inspect later.',
    },
    labels: {
      trigger: 'Trigger',
      'pre-check': 'Pre-check',
      scoring: 'Scoring',
      execution: 'Execution',
      'metadata-update': 'Metadata Update',
    },
    summaries: {
      trigger: 'An operator requests a lifecycle transition and submits the event context.',
      'pre-check': 'The system compares the new request against previous records before accepting it.',
      scoring: 'The trust engine updates the credibility score of the passport.',
      execution: 'Only a valid and authorized request is executed by the logic layer.',
      'metadata-update': 'The passport metadata, hashes, and external references are synchronized.',
    },
    details: {
      trigger:
        'The request includes who triggered the event, when it occurred, where it happened, and what proof or evidence should accompany the change.',
      'pre-check':
        'An anomaly detector verifies whether the requested event is physically and logically consistent with the recent history of the product.',
      scoring:
        'Instead of treating every event as equally trustworthy, the system updates a dynamic trust-oriented score to reflect normal behavior or suspicious deviation.',
      execution:
        'If the FSM and permission checks succeed, the lifecycle state changes. If the request is suspicious, the process can be rejected or escalated for manual review.',
      'metadata-update':
        'The last stage updates off-chain metadata references, stores new hashes, and preserves the auditable trace that links product history to the digital record.',
    },
    outputsByStep: {
      trigger: ['transition request', 'timestamp', 'location / proof payload'],
      'pre-check': ['consistency result', 'anomaly flag', 'review signal'],
      scoring: ['updated trust score', 'risk weight', 'credibility indicator'],
      execution: ['state transition', 'policy decision', 'audit escalation when needed'],
      'metadata-update': ['metadata pointer update', 'hash snapshot', 'audit-ready trace'],
    },
  },
  ja: {
    eyebrow: '運用プロセス',
    title: '本論文のシステムでは、ライフサイクルイベントは即座に履歴にならず、信頼判断を経てから正式記録になる。',
    badge: 'ステッパー',
    activeStep: '現在の段階',
    why: 'この段階が重要な理由',
    outputs: '主な出力',
    whyByStep: {
      trigger:
        'システムはまず「こういう出来事が起きた」という主張から始まる。最初の主張が弱ければ、その後の履歴全体が疑わしくなる。',
      'pre-check':
        '物理的または論理的に不自然なイベントを、レビューなしで信頼経路に入れないための段階である。',
      scoring: '信頼スコアリングにより、パスポートは単なる記録ではなく評価可能な対象になる。',
      execution: 'FSM と権限制御によって、方針が実際に強制可能なシステム挙動へ変換される。',
      'metadata-update':
        'メタデータ同期により、後から第三者が検証できる永続的な監査証跡が維持される。',
    },
    labels: {
      trigger: 'トリガー',
      'pre-check': '事前検証',
      scoring: '信頼度計算',
      execution: '実行',
      'metadata-update': 'メタデータ更新',
    },
    summaries: {
      trigger: '主体がライフサイクル遷移を要求し、そのイベント文脈を提出する段階である。',
      'pre-check': '新しい要求を受け入れる前に、既存記録との整合性を比較する。',
      scoring: '信頼エンジンがパスポートの信頼度を更新する。',
      execution: '妥当で認可された要求だけがロジック層で実行される。',
      'metadata-update': 'パスポートのメタデータ、ハッシュ、外部参照が同期される。',
    },
    details: {
      trigger:
        '要求には、誰がイベントを起こしたのか、いつ発生したのか、どこで起きたのか、どの証拠を伴うのかといった情報が含まれる。',
      'pre-check':
        '異常検知器は、要求されたイベントが直近の製品履歴に照らして物理的・論理的に整合しているかを検証する。',
      scoring:
        'すべてのイベントを同じ重みで扱うのではなく、通常行動か疑わしい逸脱かに応じて、動的な信頼指標を更新する。',
      execution:
        'FSM と権限制御の検査に通過した場合のみライフサイクル状態が変更される。疑わしい要求は拒否されるか、手動レビューへ回される。',
      'metadata-update':
        '最後の段階では、オフチェーンのメタデータ参照を更新し、新しいハッシュを保存し、製品履歴とデジタル記録を結ぶ監査証跡を残す。',
    },
    outputsByStep: {
      trigger: ['遷移要求', 'タイムスタンプ', '位置情報 / 証拠ペイロード'],
      'pre-check': ['整合性判定', '異常フラグ', 'レビュー信号'],
      scoring: ['更新後の信頼スコア', 'リスク重み', '信頼性指標'],
      execution: ['状態遷移', 'ポリシー判定', '必要時の監査エスカレーション'],
      'metadata-update': ['メタデータ参照更新', 'ハッシュ記録', '監査可能な証跡'],
    },
  },
} as const

export function ProcessFlow({ locale = 'en' }: { locale?: Locale }) {
  const [activeStepId, setActiveStepId] = useState<(typeof thesisProcessSteps)[number]['id']>('trigger')
  const activeStep = thesisProcessSteps.find((step) => step.id === activeStepId) ?? thesisProcessSteps[0]
  const copy = processCopy[locale]

  return (
    <div className="grid gap-6 xl:grid-cols-[0.98fr_1.02fr]">
      <div className="stage-surface rounded-[2rem] p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">{copy.eyebrow}</p>
            <h3 className="mt-2 text-2xl font-semibold text-white">{copy.title}</h3>
          </div>
          <span className="chip px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-100">
            {copy.badge}
          </span>
        </div>

        <div className="mt-6 space-y-3">
          {thesisProcessSteps.map((step, index) => {
            const isActive = step.id === activeStepId

            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveStepId(step.id)}
                className={[
                  'flex w-full items-start gap-4 rounded-[1.45rem] border px-4 py-4 text-left transition duration-300',
                  isActive
                    ? 'border-cyan-300/28 bg-cyan-400/[0.1] text-white'
                    : 'border-white/8 bg-white/[0.03] text-slate-200 hover:border-white/14 hover:bg-white/[0.05]',
                ].join(' ')}
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-black/18 text-xs font-semibold text-white">
                  {index + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-base font-semibold">{copy.labels[step.id]}</p>
                  <p className="mt-2 text-sm leading-7 text-slate-300">{copy.summaries[step.id]}</p>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      <div className="focus-surface rounded-[2rem] p-6 text-white">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">{copy.activeStep}</p>
        <h3 className="mt-3 text-3xl font-semibold">{copy.labels[activeStep.id]}</h3>
        <p className="mt-4 text-sm leading-7 text-slate-300">{copy.details[activeStep.id]}</p>

        <div className={['info-strip mt-6 rounded-[1.4rem] border p-4', accentClasses[activeStep.accent]].join(' ')}>
          <p className="text-xs font-semibold uppercase tracking-[0.2em]">{copy.why}</p>
          <p className="mt-2 text-sm leading-7">{copy.whyByStep[activeStep.id]}</p>
        </div>

        <div className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">{copy.outputs}</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {copy.outputsByStep[activeStep.id].map((output) => (
              <div key={output} className="flat-section rounded-[1.2rem] px-4 py-4 text-sm text-slate-200">
                {output}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
