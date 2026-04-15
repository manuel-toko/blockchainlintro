import { useMemo, useState } from 'react'
import { lifecycleStages, roleDefinitions } from '../data/systemModel'
import type { LifecycleState, Locale, Role } from '../types'

type ActionId = 'create' | 'activate' | 'maintenance' | 'close'
type ActionStatus = 'allowed' | 'denied' | 'blocked'
type AuditStatus = 'Normal' | 'Review suggested' | 'Under audit'

interface LocalizedText {
  en: string
  ja: string
}

interface ActionEvaluation {
  id: ActionId
  label: LocalizedText
  description: LocalizedText
  status: ActionStatus
  nextState: LifecycleState
  reason: LocalizedText
  requiredCredential: LocalizedText
  authorizedRoles: Role[]
}

type LogEntry =
  | { id: number; tone: 'success'; kind: 'initialized' }
  | { id: number; tone: 'success'; kind: 'success'; role: Role; actionId: ActionId; nextState: LifecycleState }
  | { id: number; tone: 'denied' | 'blocked'; kind: 'reason'; reason: LocalizedText }

type NewLogEntry =
  | { tone: 'success'; kind: 'initialized' }
  | { tone: 'success'; kind: 'success'; role: Role; actionId: ActionId; nextState: LifecycleState }
  | { tone: 'denied' | 'blocked'; kind: 'reason'; reason: LocalizedText }

const actionCopy: Record<ActionId, { label: LocalizedText; description: LocalizedText }> = {
  create: {
    label: { en: 'Create DPP record', ja: 'DPP 記録を作成' },
    description: {
      en: 'Open or reinitialize the passport with a manufacturer-authorized record.',
      ja: 'メーカー権限を持つ記録としてパスポートを新規作成または再初期化する。',
    },
  },
  activate: {
    label: { en: 'Move to Active', ja: 'Active へ遷移' },
    description: {
      en: 'Mark the item as an active product after manufacturing or service release.',
      ja: '製造完了または整備完了後、製品を使用中状態として登録する。',
    },
  },
  maintenance: {
    label: { en: 'Request maintenance', ja: '保守イベントを登録' },
    description: {
      en: 'Register a repair or service event and move the passport into maintenance.',
      ja: '修理またはサービスイベントを登録し、パスポートを保守状態へ移行する。',
    },
  },
  close: {
    label: { en: 'Close lifecycle', ja: 'ライフサイクルを終了' },
    description: {
      en: 'Send the passport to end-of-life after recovery, dismantling, or recycling confirmation.',
      ja: '回収・解体・リサイクルが確認された後、パスポートを終末状態へ移行する。',
    },
  },
}

const toneClasses: Record<ActionStatus, string> = {
  allowed: 'border-emerald-300/35 bg-emerald-500/[0.12] text-emerald-50',
  denied: 'border-rose-300/35 bg-rose-500/[0.12] text-rose-50',
  blocked: 'border-white/10 bg-white/[0.04] text-slate-300',
}

const stateText: Record<LifecycleState, LocalizedText> = {
  Manufactured: { en: 'Manufactured', ja: '製造済み' },
  Active: { en: 'Active', ja: '使用中' },
  Maintenance: { en: 'Maintenance', ja: '保守中' },
  EndOfLife: { en: 'EndOfLife', ja: '終末処理' },
}

const roleText: Record<Role, { label: LocalizedText; description: LocalizedText; credential: LocalizedText }> = {
  manufacturer: {
    label: { en: 'Manufacturer', ja: '製造者' },
    description: {
      en: 'Creates the original product passport and registers the first trusted state.',
      ja: '最初の製品パスポートを作成し、初回の信頼状態を登録する。',
    },
    credential: { en: 'Manufacturer SBT', ja: '製造者 SBT' },
  },
  user: {
    label: { en: 'User', ja: '利用者' },
    description: {
      en: 'Consumes the product and can confirm active usage or ownership-related events.',
      ja: '製品を利用し、使用中イベントや所有関連イベントを確認できる。',
    },
    credential: { en: 'Ownership-bound identity', ja: '所有者 ID' },
  },
  'repair shop': {
    label: { en: 'Repair operator', ja: '修理事業者' },
    description: {
      en: 'Adds certified maintenance records and can request valid service transitions.',
      ja: '認証済み保守記録を追加し、有効なサービス遷移を要求できる。',
    },
    credential: { en: 'Certified repair SBT', ja: '修理認証 SBT' },
  },
  recycler: {
    label: { en: 'Recycler', ja: 'リサイクル事業者' },
    description: {
      en: 'Closes the lifecycle when reuse, dismantling, or recycling is confirmed.',
      ja: '再利用・解体・リサイクルが確認された際にライフサイクルを閉じる。',
    },
    credential: { en: 'Recovery operator SBT', ja: '回収事業者 SBT' },
  },
  'regulator / auditor': {
    label: { en: 'Regulator / Auditor', ja: '監督者 / 監査者' },
    description: {
      en: 'Observes the record, reviews anomalies, and verifies whether the process remains auditable.',
      ja: '記録を観察し、異常をレビューし、プロセスが監査可能かどうかを確認する。',
    },
    credential: { en: 'Audit observer credential', ja: '監査観測資格' },
  },
}

const lifecycleStageDetails: Record<LifecycleState, LocalizedText> = {
  Manufactured: {
    en: lifecycleStages[0].detail,
    ja: '製品 ID、材料情報、初回スナップショットが登録される初期状態。',
  },
  Active: {
    en: lifecycleStages[1].detail,
    ja: '所有、保証、使用、適合性イベントが蓄積される運用状態。',
  },
  Maintenance: {
    en: lifecycleStages[2].detail,
    ja: '認証された事業者が交換部品や点検結果を記録する保守状態。',
  },
  EndOfLife: {
    en: lifecycleStages[3].detail,
    ja: '再販売、回収、リサイクル、廃棄の最終判断を保存する終末状態。',
  },
}

const uiCopy = {
  en: {
    eyebrow: 'FSM + SBT governance',
    title: 'The thesis combines legal state transitions, certified roles, and trust-oriented audit logic.',
    intro:
      'The policy engine below illustrates the thesis claim that integrity alone is not sufficient. A trustworthy DPP also needs lifecycle legality, role-bound authority, and anomaly-aware trust evaluation.',
    metrics: {
      currentState: 'Current state',
      trustScore: 'Trust score',
      auditStatus: 'Audit status',
    },
    roleSection: 'Certified role selection',
    roleHint:
      'The role cards below represent the operator identities available in the system. Maintenance requires the repair operator, and lifecycle closure requires the recycler.',
    fsmSection: 'FSM lifecycle states',
    fsmIntro:
      'The finite state machine restricts the order in which product events may become valid passport history.',
    stateLabel: 'State',
    flow: 'flow',
    actionPanel: 'Action panel',
    requiredSbt: 'Required SBT',
    authorizedRole: 'Authorized role',
    governanceLog: 'Governance log',
    note:
      'Thesis interpretation: an authorized identity alone is not enough, and structural legality alone is not enough. The proposal combines both, then adds trust-oriented review signals for suspicious behavior.',
    allowed: 'allowed',
    denied: 'denied',
    blocked: 'blocked',
    auditMap: {
      Normal: 'Normal',
      'Review suggested': 'Review suggested',
      'Under audit': 'Under audit',
    },
  },
  ja: {
    eyebrow: 'FSM + SBT ガバナンス',
    title: '本論文は、合法な状態遷移、認証された役割、信頼志向の監査ロジックを統合している。',
    intro:
      '下のポリシーエンジンは、「完全性だけでは十分ではない」という論文の主張を示している。信頼できる DPP には、ライフサイクルの合法性、役割に結び付いた権限、異常を考慮した信頼評価が必要である。',
    metrics: {
      currentState: '現在の状態',
      trustScore: '信頼スコア',
      auditStatus: '監査状態',
    },
    roleSection: '認証済み役割の選択',
    roleHint:
      '下の役割カードが、このシステムで利用できるオペレータ ID を表す。保守には修理事業者、ライフサイクル終了にはリサイクル事業者が必要である。',
    fsmSection: 'FSM ライフサイクル状態',
    fsmIntro:
      '有限状態機械は、製品イベントがどの順序で有効なパスポート履歴になれるかを制限する。',
    stateLabel: '状態',
    flow: '遷移',
    actionPanel: 'アクションパネル',
    requiredSbt: '必要な SBT',
    authorizedRole: '許可される役割',
    governanceLog: 'ガバナンスログ',
    note:
      '論文上の解釈として、認証済み ID だけでも不十分であり、構造的合法性だけでも不十分である。本提案は両者を組み合わせ、さらに疑わしい振る舞いに対する信頼レビュー信号を追加する。',
    allowed: '許可',
    denied: '拒否',
    blocked: '遷移不可',
    auditMap: {
      Normal: '正常',
      'Review suggested': 'レビュー推奨',
      'Under audit': '監査中',
    },
  },
} as const

export function LifecycleGovernanceDemo({ locale = 'en' }: { locale?: Locale }) {
  const [role, setRole] = useState<Role>('manufacturer')
  const [currentState, setCurrentState] = useState<LifecycleState>('Manufactured')
  const [trustScore, setTrustScore] = useState(92)
  const [auditStatus, setAuditStatus] = useState<AuditStatus>('Normal')
  const [log, setLog] = useState<LogEntry[]>([{ id: 1, tone: 'success', kind: 'initialized' }])
  const copy = uiCopy[locale]

  const actions = useMemo(
    () => [
      evaluateAction('create', currentState, role),
      evaluateAction('activate', currentState, role),
      evaluateAction('maintenance', currentState, role),
      evaluateAction('close', currentState, role),
    ],
    [currentState, role],
  )

  const selectedRole = roleDefinitions.find((item) => item.id === role) ?? roleDefinitions[0]

  const pushLog = (entry: NewLogEntry) => {
    setLog((current) => [{ id: Date.now(), ...entry }, ...current].slice(0, 5))
  }

  const attemptAction = (action: ActionEvaluation) => {
    if (action.status === 'blocked') {
      setTrustScore((current) => Math.max(20, current - 6))
      setAuditStatus('Under audit')
      pushLog({ tone: 'blocked', kind: 'reason', reason: action.reason })
      return
    }

    if (action.status === 'denied') {
      setTrustScore((current) => Math.max(30, current - 4))
      setAuditStatus('Review suggested')
      pushLog({ tone: 'denied', kind: 'reason', reason: action.reason })
      return
    }

    setCurrentState(action.nextState)
    setTrustScore((current) => Math.min(99, current + 1))
    setAuditStatus('Normal')
    pushLog({
      tone: 'success',
      kind: 'success',
      role,
      actionId: action.id,
      nextState: action.nextState,
    })
  }

  return (
    <div className="space-y-6">
      <div className="stage-surface rounded-[2rem] p-6 sm:p-7">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#6ee7a4]">{copy.eyebrow}</p>
            <h3 className="mt-2 text-[2.2rem] font-bold leading-tight text-white">{copy.title}</h3>
            <p className="mt-3 max-w-4xl text-[1.06rem] leading-8 text-slate-200">{copy.intro}</p>
          </div>

          <div className="grid gap-0 overflow-hidden rounded-[1.35rem] bg-white/[0.02] sm:grid-cols-3">
            <Metric label={copy.metrics.currentState} value={stateText[currentState][locale]} />
            <Metric label={copy.metrics.trustScore} value={`${trustScore}`} />
            <Metric label={copy.metrics.auditStatus} value={copy.auditMap[auditStatus]} />
          </div>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.08fr_0.92fr]">
        <div className="stage-surface space-y-6 rounded-[2rem] p-6 sm:p-7">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">{copy.roleSection}</p>
            <p className="mt-2 max-w-3xl text-[1.02rem] leading-8 text-slate-200">{copy.roleHint}</p>
            <div className="mt-4 overflow-hidden rounded-[1.35rem] bg-white/[0.02]">
              <div className="grid gap-0 sm:grid-cols-2 xl:grid-cols-1">
              {roleDefinitions.map((roleDefinition) => {
                const isActive = roleDefinition.id === role
                const roleInfo = roleText[roleDefinition.id]

                return (
                  <button
                    key={roleDefinition.id}
                    type="button"
                    onClick={() => setRole(roleDefinition.id)}
                    className={[
                      'status-row px-4 py-4 text-left transition duration-300 first:border-t-0',
                      isActive
                        ? 'bg-[#1DB954]/09 text-white shadow-[inset_2px_0_0_0_rgba(29,185,84,0.96)]'
                        : 'text-slate-200 hover:bg-white/[0.03]',
                    ].join(' ')}
                  >
                    <p className="text-[1rem] font-semibold">{roleInfo.label[locale]}</p>
                    <p className="mt-2 text-[0.98rem] leading-7 text-slate-300">{roleInfo.description[locale]}</p>
                    <span className="chip mt-3 inline-flex rounded-full px-3 py-1 text-[11px] font-semibold text-slate-100">
                      {roleInfo.credential[locale]}
                    </span>
                  </button>
                )
              })}
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">{copy.fsmSection}</p>
                <p className="mt-2 text-[1.01rem] leading-8 text-slate-200">{copy.fsmIntro}</p>
              </div>
              <span className="chip px-3 py-1 text-xs font-semibold text-white">
                {roleText[selectedRole.id].label[locale]}
              </span>
            </div>

            <div className="mt-5 grid gap-2 lg:grid-cols-4">
              {lifecycleStages.map((stage, index) => {
                const isActive = stage.id === currentState
                const isReachable = isValidTransition(currentState, stage.id)

                return (
                  <div key={stage.id} className="space-y-3">
                    <div
                      className={[
                        'flat-section rounded-[1.1rem] px-4 py-4 transition duration-200',
                        isActive
                          ? 'bg-emerald-500/[0.09] shadow-[inset_2px_0_0_0_rgba(52,211,153,0.96)]'
                          : isReachable
                            ? 'bg-emerald-500/[0.05]'
                            : 'bg-white/[0.02]',
                      ].join(' ')}
                    >
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                        {copy.stateLabel} {index + 1}
                      </p>
                      <p className="mt-2 text-[1.1rem] font-semibold text-white">{stateText[stage.id][locale]}</p>
                      <p className="mt-2 text-[0.98rem] leading-7 text-slate-300">{lifecycleStageDetails[stage.id][locale]}</p>
                    </div>
                    {index < lifecycleStages.length - 1 ? (
                      <div className="flex items-center gap-2 px-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                        <span className="h-px flex-1 bg-white/10" />
                        <span>{copy.flow}</span>
                        <span className="h-px flex-1 bg-white/10" />
                      </div>
                    ) : null}
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <div className="stage-surface rounded-[2rem] p-6 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">{copy.actionPanel}</p>
            <div className="mt-4 space-y-0">
              {actions.map((action) => (
                <button
                  key={action.id}
                  type="button"
                  onClick={() => attemptAction(action)}
                  className={[
                    'status-row w-full py-4 text-left transition duration-200 first:border-t-0 first:pt-0',
                    action.status === 'blocked' ? 'cursor-not-allowed opacity-80' : 'hover:text-white',
                  ].join(' ')}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white">{action.label[locale]}</p>
                      <p className="mt-2 text-[1rem] leading-7 text-slate-300">{action.description[locale]}</p>
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                          {copy.authorizedRole}
                        </span>
                        {action.authorizedRoles.map((authorizedRole) => (
                          <span
                            key={authorizedRole}
                            className="chip rounded-full px-3 py-1 text-[11px] font-semibold text-emerald-50"
                          >
                            {roleText[authorizedRole].label[locale]}
                          </span>
                        ))}
                      </div>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                          {copy.requiredSbt}
                        </span>
                        <span className="chip rounded-full px-3 py-1 text-[11px] font-semibold text-cyan-50">
                          {action.requiredCredential[locale]}
                        </span>
                      </div>
                    </div>
                    <span
                      className={[
                        'chip shrink-0 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em]',
                        toneClasses[action.status],
                      ].join(' ')}
                    >
                      {action.status === 'allowed' ? copy.allowed : action.status === 'denied' ? copy.denied : copy.blocked}
                    </span>
                  </div>
                  <p
                    className={[
                      'mt-3 text-[0.98rem] leading-7',
                      action.status === 'allowed'
                        ? 'text-emerald-100'
                        : action.status === 'denied'
                          ? 'text-rose-100'
                          : 'text-slate-400',
                    ].join(' ')}
                  >
                    {action.reason[locale]}
                  </p>
                </button>
              ))}
            </div>
            <div className="soft-divider mt-6 border-t border-white/8" />
          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">{copy.governanceLog}</p>
            <div className="mt-4 space-y-3">
              {log.map((entry) => (
                <div key={entry.id} className="timeline-row relative text-sm">
                  <span
                    className={[
                      'absolute -left-[5px] top-2.5 h-2.5 w-2.5 rounded-full',
                      entry.tone === 'success'
                        ? 'bg-emerald-300'
                        : entry.tone === 'denied'
                          ? 'bg-rose-300'
                          : 'bg-amber-300',
                    ].join(' ')}
                  />
                  <p
                    className={[
                      entry.tone === 'success'
                        ? 'text-emerald-50'
                        : entry.tone === 'denied'
                          ? 'text-rose-50'
                          : 'text-amber-50',
                    ].join(' ')}
                  >
                    {formatLogEntry(entry, locale)}
                  </p>
                </div>
              ))}
            </div>

            <div className="soft-divider mt-5 border-t border-emerald-300/18 pt-4 text-[1rem] leading-8 text-emerald-50">
              {copy.note}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function evaluateAction(id: ActionId, state: LifecycleState, role: Role): ActionEvaluation {
  const base = actionCopy[id]

  if (id === 'create') {
    const status: ActionStatus = role === 'manufacturer' ? 'allowed' : 'denied'

    return {
      id,
      label: base.label,
      description: base.description,
      status,
      nextState: 'Manufactured',
      reason:
        status === 'allowed'
          ? {
              en: 'Allowed: only the manufacturer credential may initialize the canonical passport.',
              ja: '許可: 正式なパスポートを初期化できるのは製造者資格のみである。',
            }
          : {
              en: 'Denied: initialization requires a manufacturer-bound credential.',
              ja: '拒否: 初期化には製造者に結び付いた資格が必要である。',
            },
      requiredCredential: {
        en: 'Manufacturer SBT',
        ja: '製造者 SBT',
      },
      authorizedRoles: ['manufacturer'],
    }
  }

  if (id === 'activate') {
    if (state === 'EndOfLife' || state === 'Active') {
      return {
        id,
        label: base.label,
        description: base.description,
        status: 'blocked',
        nextState: 'Active',
        requiredCredential:
          state === 'EndOfLife'
            ? {
                en: 'No SBT can reopen a terminal state',
                ja: '終末状態を再開できる SBT は存在しない',
              }
            : {
                en: 'No additional SBT required',
                ja: '追加の SBT は不要',
              },
        authorizedRoles: state === 'EndOfLife' ? [] : ['manufacturer', 'user', 'repair shop'],
        reason:
          state === 'EndOfLife'
            ? {
                en: 'Blocked by FSM: a terminal lifecycle state cannot return to active circulation.',
                ja: 'FSM により拒否: 終末状態に入った製品は再び使用中へ戻れない。',
              }
            : {
                en: 'Blocked by FSM: the product is already active.',
                ja: 'FSM により拒否: 製品はすでに使用中状態である。',
              },
      }
    }

    const allowedRoles: Role[] = state === 'Manufactured' ? ['manufacturer', 'user'] : ['repair shop']
    const status: ActionStatus = allowedRoles.includes(role) ? 'allowed' : 'denied'

    return {
      id,
      label: base.label,
      description: base.description,
      status,
      nextState: 'Active',
      reason:
        status === 'allowed'
          ? state === 'Manufactured'
            ? {
                en: 'Allowed: activation is valid after manufacturing when initiated by the manufacturer or user.',
                ja: '許可: 製造後の Active 遷移は製造者または利用者によって実行できる。',
              }
            : {
                en: 'Allowed: the repair credential can release the product back to active use.',
                ja: '許可: 修理資格を持つ主体は製品を再び使用中へ戻せる。',
              }
          : state === 'Manufactured'
            ? {
                en: 'Denied: this transition requires a manufacturer or user identity.',
                ja: '拒否: この遷移には製造者または利用者の ID が必要である。',
              }
            : {
                en: 'Denied: only the repair operator may release a serviced product.',
                ja: '拒否: 整備済み製品を再稼働させられるのは修理事業者のみである。',
              },
      requiredCredential:
        state === 'Manufactured'
          ? {
              en: 'Manufacturer SBT or Ownership-bound identity',
              ja: '製造者 SBT または所有者 ID',
            }
          : {
              en: 'Certified repair SBT',
              ja: '修理認証 SBT',
            },
      authorizedRoles: state === 'Manufactured' ? ['manufacturer', 'user'] : ['repair shop'],
    }
  }

  if (id === 'maintenance') {
    if (state !== 'Active') {
      return {
        id,
        label: base.label,
        description: base.description,
        status: 'blocked',
        nextState: 'Maintenance',
        requiredCredential: {
          en: 'Certified repair SBT',
          ja: '修理認証 SBT',
        },
        authorizedRoles: ['repair shop'],
        reason:
          state === 'Manufactured'
            ? {
                en: 'Blocked by FSM: maintenance only makes sense after the product is already in circulation.',
                ja: 'FSM により拒否: 保守は製品が流通状態に入った後でのみ意味を持つ。',
              }
            : state === 'Maintenance'
              ? {
                  en: 'Blocked by FSM: the product is already in maintenance.',
                  ja: 'FSM により拒否: 製品はすでに保守状態にある。',
                }
              : {
                  en: 'Blocked by FSM: end-of-life is terminal and cannot re-enter service.',
                  ja: 'FSM により拒否: 終末状態は最終状態であり、再び保守や使用へ戻れない。',
                },
      }
    }

    return {
      id,
      label: base.label,
      description: base.description,
      status: role === 'repair shop' ? 'allowed' : 'denied',
      nextState: 'Maintenance',
      reason:
        role === 'repair shop'
          ? {
              en: 'Allowed: the repair operator credential can register a maintenance event.',
              ja: '許可: 修理事業者資格を持つ主体は保守イベントを登録できる。',
            }
          : {
              en: 'Denied: maintenance requires a repair-operator credential.',
              ja: '拒否: 保守登録には修理事業者資格が必要である。',
            },
      requiredCredential: {
        en: 'Certified repair SBT',
        ja: '修理認証 SBT',
      },
      authorizedRoles: ['repair shop'],
    }
  }

  if (state !== 'Active' && state !== 'Maintenance') {
    return {
      id,
      label: base.label,
      description: base.description,
      status: 'blocked',
      nextState: 'EndOfLife',
      reason:
        state === 'Manufactured'
          ? {
              en: 'Blocked by FSM: the lifecycle should first enter active circulation before closure.',
              ja: 'FSM により拒否: 終了させる前に、まず製品は使用中状態へ入る必要がある。',
            }
          : {
              en: 'Blocked by FSM: the lifecycle is already closed.',
              ja: 'FSM により拒否: ライフサイクルはすでに終了している。',
            },
      requiredCredential: {
        en: 'Recovery operator SBT',
        ja: '回収事業者 SBT',
      },
      authorizedRoles: ['recycler'],
    }
  }

  return {
    id,
    label: base.label,
    description: base.description,
    status: role === 'recycler' ? 'allowed' : 'denied',
    nextState: 'EndOfLife',
    reason:
      role === 'recycler'
        ? {
            en: 'Allowed: only the recycler credential can close the lifecycle and record recovery.',
            ja: '許可: ライフサイクルを終了し、回収結果を記録できるのはリサイクル事業者資格のみである。',
          }
        : {
            en: 'Denied: end-of-life closure requires the recycler credential.',
            ja: '拒否: 終末処理への移行にはリサイクル事業者資格が必要である。',
          },
    requiredCredential: {
      en: 'Recovery operator SBT',
      ja: '回収事業者 SBT',
    },
    authorizedRoles: ['recycler'],
  }
}

function isValidTransition(from: LifecycleState, to: LifecycleState) {
  if (from === to) {
    return false
  }

  return (
    (from === 'Manufactured' && to === 'Active') ||
    (from === 'Active' && (to === 'Maintenance' || to === 'EndOfLife')) ||
    (from === 'Maintenance' && (to === 'Active' || to === 'EndOfLife'))
  )
}

function formatLogEntry(entry: LogEntry, locale: Locale) {
  if (entry.kind === 'initialized') {
    return locale === 'ja'
      ? '製造者がパスポートを初期化し、最初の信頼できるライフサイクル状態を固定した。'
      : 'The manufacturer initialized the passport and anchored the first trusted lifecycle state.'
  }

  if (entry.kind === 'reason') {
    return entry.reason[locale]
  }

  const roleLabel = roleText[entry.role].label[locale]
  const actionLabel = actionCopy[entry.actionId].label[locale]
  const stateLabel = stateText[entry.nextState][locale]

  return locale === 'ja'
    ? `${roleLabel} が「${actionLabel}」を実行し、ライフサイクルは ${stateLabel} へ遷移した。`
    : `${roleLabel} executed "${actionLabel}" and the lifecycle moved to ${stateLabel}.`
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="status-row px-4 py-3 text-white first:border-t-0 sm:border-l sm:border-white/8 sm:first:border-l-0 sm:border-t-0">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">{label}</p>
      <p className="mt-2 text-[1.2rem] font-semibold">{value}</p>
    </div>
  )
}
