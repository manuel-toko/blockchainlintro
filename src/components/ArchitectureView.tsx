import { useState } from 'react'
import { thesisArchitectureLayers } from '../data/systemModel'
import type { Locale } from '../types'
import { ArchitectureLayerPanel } from './ArchitectureLayerPanel'

const architectureCopy = {
  en: {
    eyebrow: 'Thesis architecture',
    title: 'The proposed DPP system separates persistence, routing, logic, and risk governance.',
    badge: 'Click layers',
    note:
      'The architecture is intentionally layered so that data persistence, system entry, lifecycle policy, and trust-oriented audit logic remain conceptually distinct.',
    selected: 'Selected layer',
    components: 'Core components',
    responsibilities: 'Responsibilities',
    layers: {
      storage: {
        title: 'Storage Layer',
        shortLabel: 'Storage',
        summary: 'Persistent product state, ownership markers, trust-related values, and content hashes.',
        description:
          'The storage layer preserves the auditable state of the passport. It is responsible for stable identifiers, ownership binding, lifecycle state snapshots, trust score values, and references to off-chain metadata.',
        responsibilities: [
          'Persist token identifiers and ownership-related state',
          'Keep lifecycle state and trust score snapshots stable',
          'Anchor hashes or pointers to lifecycle metadata',
        ],
      },
      proxy: {
        title: 'Proxy / Routing Layer',
        shortLabel: 'Proxy',
        summary: 'Single entry point that forwards requests to the correct logic module.',
        description:
          'The proxy layer acts as the controlled gateway of the system. It routes requests to the right logic modules and allows future extensibility without collapsing the whole architecture into one monolithic contract.',
        responsibilities: [
          'Receive external transition requests',
          'Dispatch calls to lifecycle or transfer logic',
          'Keep upgrade and modular routing boundaries explicit',
        ],
      },
      logic: {
        title: 'Logic Layer',
        shortLabel: 'Logic',
        summary: 'Core lifecycle rules, transfer logic, and transition validation.',
        description:
          'The logic layer contains the formal behavior of the thesis system. This includes FSM transition enforcement, role-bound actions, and business rules that decide whether a product event is structurally legal.',
        responsibilities: [
          'Validate allowed lifecycle transitions',
          'Check who is permitted to perform each action',
          'Execute accepted operations in a consistent order',
        ],
      },
      risk: {
        title: 'Risk / Audit Layer',
        shortLabel: 'Risk',
        summary: 'Anomaly detection, audit triggers, and dynamic trust scoring.',
        description:
          'The risk and audit layer extends the thesis beyond static record keeping. It evaluates suspicious behavior, updates trust-oriented indicators, and supports the idea that a DPP should be both traceable and assessable.',
        responsibilities: [
          'Check spatiotemporal or logical inconsistency before execution',
          'Update trust score signals after normal or suspicious events',
          'Mark records for review when abnormal behavior appears',
        ],
      },
    },
  },
  ja: {
    eyebrow: '論文アーキテクチャ',
    title: '提案する DPP システムは、永続化・ルーティング・ロジック・リスク統治を分離して設計されている。',
    badge: 'レイヤー選択',
    note:
      'このアーキテクチャは意図的に層化されており、データ保存、システム入口、ライフサイクル方針、信頼志向の監査ロジックを概念的に分離している。',
    selected: '選択中のレイヤー',
    components: '主要コンポーネント',
    responsibilities: '主な役割',
    layers: {
      storage: {
        title: '保存層',
        shortLabel: '保存層',
        summary: '製品状態、所有情報、信頼関連値、コンテンツハッシュを永続的に保持する。',
        description:
          '保存層はパスポートの監査可能な状態を保持する。安定した識別子、所有結合、ライフサイクル状態のスナップショット、信頼スコア、オフチェーンメタデータ参照を管理する。',
        responsibilities: [
          'トークン識別子と所有関連状態を永続化する',
          'ライフサイクル状態と信頼スコアの記録を安定的に保持する',
          'ライフサイクルメタデータへのハッシュまたはポインタを固定する',
        ],
      },
      proxy: {
        title: 'プロキシ / ルーティング層',
        shortLabel: 'プロキシ層',
        summary: '外部要求を適切なロジックモジュールへ転送する単一の入口となる。',
        description:
          'プロキシ層はシステムの制御されたゲートウェイとして機能する。要求を正しいロジックモジュールへ振り分け、アーキテクチャ全体を単一契約へ潰さずに将来拡張を可能にする。',
        responsibilities: [
          '外部からの遷移要求を受け取る',
          'ライフサイクルまたは移転ロジックへ呼び出しを振り分ける',
          'アップグレード境界とモジュール境界を明確に保つ',
        ],
      },
      logic: {
        title: 'ロジック層',
        shortLabel: 'ロジック層',
        summary: 'FSM 規則、移転ロジック、遷移検証などの中核ルールを担う。',
        description:
          'ロジック層には論文システムの形式的な振る舞いが置かれる。FSM による遷移強制、主体に紐付く操作権限、製品イベントが構造的に合法かどうかを判断する業務ルールが含まれる。',
        responsibilities: [
          '許可されたライフサイクル遷移を検証する',
          '各操作を誰が実行できるかを確認する',
          '受理された操作を一貫した順序で実行する',
        ],
      },
      risk: {
        title: 'リスク / 監査層',
        shortLabel: '監査層',
        summary: '異常検知、監査トリガー、動的な信頼スコアリングを担う。',
        description:
          'リスク / 監査層は、この論文を単なる静的記録管理から拡張する。疑わしい行動を評価し、信頼指標を更新し、DPP が追跡可能であるだけでなく評価可能でもあるべきという考え方を支える。',
        responsibilities: [
          '実行前に時空間的・論理的な不整合を確認する',
          '通常イベントまたは疑わしいイベントの後で信頼スコアを更新する',
          '異常行動が見られた場合に記録をレビュー対象としてマークする',
        ],
      },
    },
  },
} as const

export function ArchitectureView({ locale = 'en' }: { locale?: Locale }) {
  const [activeLayerId, setActiveLayerId] = useState<(typeof thesisArchitectureLayers)[number]['id']>('logic')
  const copy = architectureCopy[locale]
  const activeLayer = thesisArchitectureLayers.find((layer) => layer.id === activeLayerId) ?? thesisArchitectureLayers[2]
  const activeLayerCopy = copy.layers[activeLayer.id]

  return (
    <div className="grid gap-6 xl:grid-cols-[1.06fr_0.94fr]">
      <div className="stage-surface rounded-[2rem] p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#6ee7a4]">{copy.eyebrow}</p>
            <h3 className="mt-2 text-[2.1rem] font-semibold text-white">{copy.title}</h3>
          </div>
          <span className="chip px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#c8ffd9]">
            {copy.badge}
          </span>
        </div>

        <div className="relative mt-6 overflow-hidden rounded-[1.35rem] bg-black/18 px-5 py-6 sm:px-7 sm:py-8">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <defs>
              <marker id="thesis-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 z" fill="#cbd5e1" />
              </marker>
            </defs>
            <line x1="38" y1="50" x2="62" y2="50" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" markerEnd="url(#thesis-arrow)" />
            <line x1="50" y1="38" x2="50" y2="62" stroke="rgba(255,255,255,0.18)" strokeWidth="1.2" markerEnd="url(#thesis-arrow)" />
            <circle cx="50" cy="50" r="2.2" fill="rgba(29,185,84,0.16)" stroke="rgba(29,185,84,0.3)" strokeWidth="0.7" />
          </svg>

          <div className="relative z-10 grid gap-6 md:grid-cols-2 md:gap-x-14 md:gap-y-12">
            {thesisArchitectureLayers.map((layer) => {
              const layerCopy = copy.layers[layer.id]

              return (
                <ArchitectureLayerPanel
                  key={layer.id}
                  layer={{
                    ...layer,
                    title: layerCopy.title,
                    shortLabel: layerCopy.shortLabel,
                    summary: layerCopy.summary,
                  }}
                  active={layer.id === activeLayerId}
                  onSelect={() => setActiveLayerId(layer.id)}
                  className="min-h-[11rem]"
                  eyebrow={locale === 'ja' ? 'レイヤー' : 'Layer'}
                />
              )
            })}
          </div>
        </div>

        <div className="soft-divider mt-5 border-t border-white/8 pt-4 text-[1.04rem] leading-8 text-slate-300">
          {copy.note}
        </div>
      </div>

      <div className="stage-surface rounded-[2rem] p-6 text-white">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">{copy.selected}</p>
        <h3 className="mt-3 text-[2.4rem] font-semibold">{activeLayerCopy.title}</h3>
        <p className="mt-4 text-[1.06rem] leading-8 text-slate-300">{activeLayerCopy.description}</p>

        <div className="mt-6 grid gap-5">
          <div className="soft-divider border-t border-white/8 pt-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{copy.components}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {activeLayer.components.map((component) => (
                <span key={component} className="chip rounded-full px-3 py-1 text-xs font-semibold text-slate-100">
                  {component}
                </span>
              ))}
            </div>
          </div>

          <div className="soft-divider border-t border-white/8 pt-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{copy.responsibilities}</p>
            <div className="mt-3 space-y-0">
              {activeLayerCopy.responsibilities.map((responsibility, index) => (
                <div
                  key={responsibility}
                  className={['status-row py-3 text-[1rem] leading-8 text-slate-200', index === 0 ? 'border-t-0 pt-0' : ''].join(' ')}
                >
                  {responsibility}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
