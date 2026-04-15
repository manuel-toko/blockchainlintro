import { useEffect, useMemo, useState } from 'react'
import type { Locale } from '../types'
import { meetsDifficulty, mineMockHash } from '../utils/mockCrypto'

type Vote = 'Attack' | 'Retreat'

interface MiningAttempt {
  nonce: number
  hash: string
  success: boolean
}

interface ConsensusStep {
  id: string
  title: string
  titleJa: string
  detail: string
  detailJa: string
  accent: string
}

const miningPayload = 'Block 6 | Repair record anchored'
const miningDifficulty = '000'
const honestNodeCount = 4
const generalNames = ['Astra', 'Borin', 'Cyra', 'Doran', 'Elin']

const consensusSteps: ConsensusStep[] = [
  {
    id: 'receive',
    title: 'Transactions arrive',
    titleJa: '取引を受け取る',
    detail:
      'The network first receives candidate transactions and assembles a block proposal.',
    detailJa:
      'ネットワークは最初に取引候補を受け取り、ブロック候補を組み立てる。',
    accent: 'border-cyan-300/28 bg-cyan-400/[0.07]',
  },
  {
    id: 'candidate',
    title: 'Candidate block is built',
    titleJa: '候補ブロックを作る',
    detail:
      'The block contains transaction data, the previous block hash, and metadata such as a nonce.',
    detailJa:
      'ブロックには取引データ、直前ブロックのハッシュ、そして nonce などのメタデータが含まれる。',
    accent: 'border-sky-300/28 bg-sky-400/[0.07]',
  },
  {
    id: 'selection',
    title: 'PoW or PoS selects the winner',
    titleJa: 'PoW または PoS が候補を選ぶ',
    detail:
      'PoW searches for a valid nonce under a difficulty target. PoS instead selects validators according to stake.',
    detailJa:
      'PoW は難易度条件を満たす nonce を探索する。PoS はその代わりに保有量に応じて検証者を選ぶ。',
    accent: 'border-violet-300/28 bg-violet-400/[0.07]',
  },
  {
    id: 'verify',
    title: 'Network verifies the block',
    titleJa: 'ネットワークが検証する',
    detail:
      'Peers check the proposed block and tend to follow the chain backed by valid rules and the most accumulated work or stake-based finality.',
    detailJa:
      '参加ノードは候補ブロックを検証し、有効な規則と十分な作業量またはステーク確定性を持つ側に従う。',
    accent: 'border-emerald-300/28 bg-emerald-400/[0.07]',
  },
  {
    id: 'stabilize',
    title: 'Difficulty or validator rules stabilize the system',
    titleJa: '難易度や検証者規則で安定化する',
    detail:
      'PoW adjusts difficulty over time to control block frequency. PoS instead relies on validator incentives and slashing-style discipline.',
    detailJa:
      'PoW は難易度調整によってブロック生成頻度を安定させる。PoS は検証者インセンティブや罰則設計で安定性を保つ。',
    accent: 'border-slate-300/22 bg-white/[0.04]',
  },
]

export function MiningConsensusChapter({ locale = 'en' }: { locale?: Locale }) {
  const copy =
    locale === 'ja'
      ? {
          overview: '合意形成の論点',
          overviewTitle: 'ブロックチェーンが機能する理由は「誰が次のブロックを書くか」を決める仕組みにある。',
          overviewBody:
            'ハッシュ連結だけでは分散台帳は完成しない。複数の参加者がいる環境では、次のブロック候補をどう選び、不正な書き換えをどう高コスト化するかが中心課題になる。',
          consensus: '合意形成',
          consensusText:
            'ネットワーク全体がどの候補ブロックを正当とみなすかを決める規則。',
          pow: 'Proof of Work',
          powText:
            'Nonce 探索という計算作業を要求し、履歴改ざんを高価にする。',
          pos: 'Proof of Stake',
          posText:
            '保有量をもとに検証者を選ぶ代替案。省エネルギーだが別の集中化リスクを持つ。',
        }
      : {
          overview: 'Consensus framing',
          overviewTitle:
            'Blockchain works because the network has a rule for who gets to add the next block.',
          overviewBody:
            'Hash links explain how blocks are connected. Consensus explains how the network chooses one next block and why rewriting old history becomes hard.',
          consensus: 'Consensus',
          consensusText:
            'The rule that helps the network choose one next block.',
          pow: 'Proof of Work',
          powText:
            'Makes miners do repeated work, so cheating becomes expensive.',
          pos: 'Proof of Stake',
          posText:
            'Chooses validators by stake. It uses less energy, but has different fairness risks.',
        }

  return (
    <div className="space-y-6">
      <section className="stage-surface rounded-[2rem] p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">
          {copy.overview}
        </p>
        <h3 className="mt-3 text-2xl font-semibold text-white">{copy.overviewTitle}</h3>
        <p className="mt-3 max-w-5xl text-sm leading-7 text-slate-300">{copy.overviewBody}</p>
        <div className="soft-divider mt-6 border-t border-white/8 pt-4">
          <div className="grid gap-0 xl:grid-cols-3">
            <ConceptCard title={copy.consensus} text={copy.consensusText} tone="sky" />
            <ConceptCard title={copy.pow} text={copy.powText} tone="violet" />
            <ConceptCard title={copy.pos} text={copy.posText} tone="emerald" />
          </div>
        </div>
      </section>

      <section className="stage-surface rounded-[2rem] p-6">
        <div className="space-y-6">
          <ConsensusFlow locale={locale} embedded />
          <div className="soft-divider border-t border-white/8" />
          <NonceExplorer locale={locale} embedded />
        </div>
      </section>
      <MiningSimulator locale={locale} />
      <section className="stage-surface rounded-[2rem] p-6">
        <div className="space-y-6">
          <AttackSimulation locale={locale} embedded />
          <div className="soft-divider border-t border-white/8" />
          <ByzantineSimulation locale={locale} embedded />
        </div>
      </section>
    </div>
  )
}

function ConsensusFlow({ locale, embedded = false }: { locale: Locale; embedded?: boolean }) {
  const copy =
    locale === 'ja'
      ? {
          eyebrow: '処理フロー',
          title: '合意形成の基本フロー',
          intro:
            'ブロックチェーンは単にブロックを並べるのではなく、候補ブロックの生成、選択、検証、安定化までを繰り返して動く。',
        }
      : {
          eyebrow: 'Process flow',
          title: 'How a new block is accepted',
          intro:
            'A blockchain does more than stack blocks. It keeps repeating the same cycle: gather records, build a block, choose one, verify it, and keep the system stable.',
        }

  const content = (
    <>
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">
        {copy.eyebrow}
      </p>
      <h3 className="mt-3 text-2xl font-semibold text-white">{copy.title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-300">{copy.intro}</p>
      <div className="mt-6 overflow-hidden rounded-[1.6rem] border border-white/6 bg-white/[0.02]">
        {consensusSteps.map((step, index) => (
          <div
            key={step.id}
            className={['status-row px-5 py-5', index === 0 ? 'border-t-0' : ''].join(' ')}
          >
            <div className="flex items-start gap-4">
              <span className="chip inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-100">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white">
                  {locale === 'ja' ? step.titleJa : step.title}
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  {locale === 'ja' ? step.detailJa : step.detail}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )

  return embedded ? content : <section className="stage-surface rounded-[2rem] p-6">{content}</section>
}

function NonceExplorer({ locale, embedded = false }: { locale: Locale; embedded?: boolean }) {
  const [nonce, setNonce] = useState(0)
  const hash = useMemo(() => mineMockHash(miningPayload, nonce), [nonce])
  const success = meetsDifficulty(hash, miningDifficulty)

  const copy =
    locale === 'ja'
      ? {
          eyebrow: 'Nonce インタラクション',
          title: 'nonce を少し変えるだけで、候補ブロックのハッシュはすぐに変わる。',
          intro:
            'この小さなデモでは重い採掘ループを回さず、nonce を手で動かしてハッシュ結果と難易度条件の関係を確認する。PoW の核心は、この値を何度も変えながら条件を満たす候補を探す点にある。',
          nonce: '現在の nonce',
          target: '目標条件',
          status: '状態',
          matched: '条件を満たした',
          notMatched: 'まだ条件を満たさない',
          stepDown: '減らす',
          stepUp: '増やす',
          random: 'ランダム',
          note:
            '実際の PoW では、この単純な操作を非常に多く繰り返し、先に条件を満たした側が次のブロック候補として有利になる。',
          output: 'ハッシュ出力',
        }
      : {
          eyebrow: 'Nonce interaction',
          title: 'A small nonce change immediately changes the block hash.',
          intro:
            'This mini demo avoids heavy mining loops. You move the nonce by hand and watch the hash change. In PoW, miners repeat this same step many times until one hash meets the rule.',
          nonce: 'Current nonce',
          target: 'Target rule',
          status: 'Status',
          matched: 'Target satisfied',
          notMatched: 'Not satisfied yet',
          stepDown: 'Decrease',
          stepUp: 'Increase',
          random: 'Random',
          note:
            'Real PoW simply repeats this same action many times. The expensive part is not the idea itself, but the volume of repeated attempts.',
          output: 'Hash output',
        }

  const content = (
    <div className="grid gap-5 xl:grid-cols-[1.05fr_0.95fr]">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">
          {copy.eyebrow}
        </p>
        <h3 className="mt-3 text-2xl font-semibold text-white">{copy.title}</h3>
        <p className="mt-3 text-sm leading-7 text-slate-300">{copy.intro}</p>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setNonce((current) => Math.max(0, current - 1))}
            className="glass-button rounded-full px-4 py-2 text-sm font-semibold text-slate-100"
          >
            {copy.stepDown}
          </button>
          <button
            type="button"
            onClick={() => setNonce((current) => current + 1)}
            className="glass-button-primary rounded-full px-4 py-2 text-sm font-semibold text-white"
          >
            {copy.stepUp}
          </button>
          <button
            type="button"
            onClick={() => setNonce(Math.floor(Math.random() * 12000))}
            className="glass-button rounded-full px-4 py-2 text-sm font-semibold text-cyan-100"
          >
            {copy.random}
          </button>
        </div>

        <div className="mt-6 overflow-hidden rounded-[1.25rem] bg-white/[0.02]">
          <div className="grid gap-0 sm:grid-cols-3">
            <MetricCard label={copy.nonce} value={`${nonce}`} />
            <MetricCard label={copy.target} value={miningDifficulty} mono />
            <MetricCard label={copy.status} value={success ? copy.matched : copy.notMatched} />
          </div>
        </div>
      </div>

      <div className="stage-surface rounded-[1.35rem] p-5 text-white">
        <div
          className={[
            'rounded-[1.1rem] p-5',
            success
              ? 'bg-emerald-500/[0.08]'
              : 'bg-white/[0.03]',
          ].join(' ')}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
            {copy.output}
          </p>
          <p className="mt-3 break-all font-mono text-sm text-slate-100">{hash}</p>
          <div className="mt-4 h-2 rounded-full bg-white/8">
            <div
              className={[
                'h-full rounded-full transition-all duration-300',
                success
                  ? 'w-full bg-emerald-400'
                  : hash.startsWith('00')
                    ? 'w-2/3 bg-cyan-300'
                    : hash.startsWith('0')
                      ? 'w-1/3 bg-cyan-500'
                      : 'w-[12%] bg-slate-500',
              ].join(' ')}
            />
          </div>
        </div>

        <div className="soft-divider mt-4 border-t border-white/8 pt-4 text-sm leading-7 text-slate-200">
          {copy.note}
        </div>
      </div>
    </div>
  )

  return embedded ? content : <section className="stage-surface rounded-[2rem] p-6">{content}</section>
}

function MiningSimulator({ locale }: { locale: Locale }) {
  const [isMining, setIsMining] = useState(false)
  const [attempts, setAttempts] = useState(0)
  const [currentNonce, setCurrentNonce] = useState(0)
  const [currentHash, setCurrentHash] = useState(mineMockHash(miningPayload, 0))
  const [recentAttempts, setRecentAttempts] = useState<MiningAttempt[]>([])
  const [successAttempt, setSuccessAttempt] = useState<MiningAttempt | null>(null)

  useEffect(() => {
    if (!isMining) {
      return
    }

    let nonce = Math.floor(Math.random() * 6000)
    let totalAttempts = 0

    const timer = window.setInterval(() => {
      const batch: MiningAttempt[] = []
      let solved: MiningAttempt | null = null

      for (let index = 0; index < 55; index += 1) {
        nonce += 1
        totalAttempts += 1

        const hash = mineMockHash(miningPayload, nonce)
        const success = meetsDifficulty(hash, miningDifficulty)
        const attempt = { nonce, hash, success }

        batch.unshift(attempt)

        if (success) {
          solved = attempt
          break
        }
      }

      if (batch[0]) {
        setCurrentNonce(batch[0].nonce)
        setCurrentHash(batch[0].hash)
      }

      setAttempts(totalAttempts)
      setRecentAttempts((current) => [...batch, ...current].slice(0, 8))

      if (solved) {
        setSuccessAttempt(solved)
        setIsMining(false)
      }
    }, 45)

    return () => window.clearInterval(timer)
  }, [isMining])

  const copy =
    locale === 'ja'
      ? {
          eyebrow: 'PoW 実演',
          title: 'PoW は nonce を変え続けて条件を満たすまで計算する。',
          intro:
            `ここではブロックハッシュが ${miningDifficulty} で始まるまで nonce を試し続ける。これが「作業量」であり、履歴を書き換えるには同じ計算を再び払わなければならない。`,
          note:
            'PoW は難しい計算問題を競わせることでブロック生成権を配分し、さらに難易度調整によって生成ペースを安定させる。',
          mine: '採掘開始',
          mining: '採掘中...',
          reset: 'リセット',
          attempts: '試行回数',
          nonce: '現在の nonce',
          difficulty: '難易度条件',
          status: '状態',
          success: `成功: ${attempts} 回で成立`,
          inProgress: '探索中',
          idle: 'ボタンを押して開始',
          recent: '直近の試行',
          empty: 'ここに試行ログが表示される。',
        }
      : {
          eyebrow: 'PoW demo',
          title: 'PoW keeps trying new nonce values until the hash matches the rule.',
          intro:
            `This demo keeps trying nonce values until the block hash begins with ${miningDifficulty}. That repeated work is what makes history rewriting expensive: an attacker would have to do the work again.`,
          note:
            'In simple terms, PoW is a race. The winner is the first miner who finds a hash that matches the rule. The network then adjusts difficulty so blocks do not appear too fast or too slowly.',
          mine: 'Mine Block',
          mining: 'Mining...',
          reset: 'Reset',
          attempts: 'Attempts',
          nonce: 'Current nonce',
          difficulty: 'Difficulty rule',
          status: 'Status',
          success: `Success after ${attempts} attempts`,
          inProgress: 'Searching for a valid hash',
          idle: 'Press the button to start',
          recent: 'Recent nonce attempts',
          empty: 'Mining attempts will appear here.',
        }

  return (
    <section className="stage-surface rounded-[2rem] p-6">
      <div className="grid gap-5 xl:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">
            {copy.eyebrow}
          </p>
          <h3 className="mt-3 text-2xl font-semibold text-white">{copy.title}</h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">{copy.intro}</p>
          <div className="info-strip mt-5 rounded-[1.4rem] px-4 py-4 text-sm leading-7 text-slate-200">
            {copy.note}
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                setAttempts(0)
                setCurrentNonce(0)
                setCurrentHash(mineMockHash(miningPayload, 0))
                setRecentAttempts([])
                setSuccessAttempt(null)
                setIsMining(true)
              }}
              disabled={isMining}
              className="glass-button-primary rounded-full px-5 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-45"
            >
              {isMining ? copy.mining : copy.mine}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsMining(false)
                setAttempts(0)
                setCurrentNonce(0)
                setCurrentHash(mineMockHash(miningPayload, 0))
                setRecentAttempts([])
                setSuccessAttempt(null)
              }}
              className="glass-button rounded-full px-5 py-2.5 text-sm font-semibold text-slate-100"
            >
              {copy.reset}
            </button>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <MetricCard label={copy.attempts} value={`${attempts}`} />
            <MetricCard label={copy.nonce} value={`${currentNonce}`} />
            <MetricCard label={copy.difficulty} value={miningDifficulty} mono />
          </div>
        </div>

        <div className="focus-surface space-y-4 rounded-[1.75rem] p-5 text-white">
          <div
            className={[
              'info-strip rounded-[1.4rem] border p-5',
              successAttempt
                ? 'border-emerald-300/28 bg-emerald-500/[0.08]'
                : isMining
                  ? 'border-cyan-300/28 bg-cyan-400/[0.08]'
                  : 'border-white/8 bg-white/[0.03]',
            ].join(' ')}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
              {copy.status}
            </p>
            <p className="mt-3 text-2xl font-semibold text-white">
              {successAttempt ? copy.success : isMining ? copy.inProgress : copy.idle}
            </p>
            <p className="mt-3 break-all font-mono text-sm text-slate-200">{currentHash}</p>
          </div>

          <div>
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                {copy.recent}
              </p>
              <span
                className={[
                  'h-2.5 w-2.5 rounded-full',
                  isMining ? 'animate-pulse bg-cyan-400' : 'bg-slate-500',
                ].join(' ')}
              />
            </div>
            <div className="mt-4 space-y-2">
              {recentAttempts.length ? (
                recentAttempts.map((attempt) => (
                  <div
                    key={`${attempt.nonce}-${attempt.hash}`}
                    className={[
                      'status-row flex items-center justify-between px-1 py-3 text-sm',
                      attempt.success ? 'text-emerald-50' : 'text-slate-200',
                    ].join(' ')}
                  >
                    <span className="font-mono">nonce {attempt.nonce}</span>
                    <span className="font-mono">{attempt.hash.slice(0, 14)}...</span>
                  </div>
                ))
              ) : (
                <div className="info-strip rounded-[1.2rem] px-4 py-3 text-sm text-slate-300">
                  {copy.empty}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function AttackSimulation({ locale, embedded = false }: { locale: Locale; embedded?: boolean }) {
  const [sybilNodes, setSybilNodes] = useState(2)
  const [miningCostEnabled, setMiningCostEnabled] = useState(false)
  const [attackerCompute, setAttackerCompute] = useState(10)
  const honestInfluence = miningCostEnabled ? honestNodeCount * 12 : honestNodeCount
  const attackerInfluence = miningCostEnabled ? attackerCompute : sybilNodes + 1
  const attackerDominates = attackerInfluence >= honestInfluence

  const copy =
    locale === 'ja'
      ? {
          eyebrow: 'Sybil 攻撃',
          title: 'ID だけに依存すると、偽ノードの大量作成で多数派を装える。',
          intro:
            'Sybil 攻撃では、一人の攻撃者が多数の偽 ID を作る。もし合意が単に人数を数えるだけなら、攻撃者は低コストで多数派を獲得できる。',
          note:
            'PoW の意味は、影響力を ID 数ではなく計算資源に結び付ける点にある。これにより、偽名を増やすだけでは支配できなくなる。',
          addFake: '偽ノード追加',
          removeFake: '偽ノード削除',
          enableCost: '採掘コストを有効化',
          disableCost: '採掘コストを無効化',
          addCompute: '攻撃者の計算力を追加',
          honest: miningCostEnabled ? '正直側の計算力' : '正直側の ID 数',
          attacker: miningCostEnabled ? '攻撃者の計算力' : '攻撃者の ID 数',
          result: '結果',
          dominates: '攻撃者が優勢',
          majority: '正直側が維持',
          dominatesBody:
            'コストが無いと、偽 ID はそのまま多数派の票として数えられる。ID だけでは安全性にならない。',
          majorityBody:
            'コストを有効にすると、偽 ID を増やすだけでは不十分になる。攻撃者は実際の計算力を用意しなければならない。',
          network: 'ネットワーク表示',
          honestNodes: '正直なノード',
          attackerNodes: '攻撃者の ID',
        }
      : {
          eyebrow: 'Sybil attack',
          title: 'If the system only counts identities, fake nodes can fake a majority.',
          intro:
            'A Sybil attack lets one attacker create many fake identities. If the system only counts participants, the attacker can win cheaply.',
          note:
            'PoW matters because it ties influence to work instead of usernames. Making more names is cheap. Making more work is not.',
          addFake: 'Add fake node',
          removeFake: 'Remove fake node',
          enableCost: 'Enable mining cost',
          disableCost: 'Disable mining cost',
          addCompute: 'Add attacker compute',
          honest: miningCostEnabled ? 'Honest hash power' : 'Honest identities',
          attacker: miningCostEnabled ? 'Attacker hash power' : 'Attacker identities',
          result: 'Security result',
          dominates: 'Attacker dominates',
          majority: 'Honest majority holds',
          dominatesBody:
            'Without mining cost, fake identities count as extra voices. Identity alone is weak.',
          majorityBody:
            'With mining cost enabled, fake identities alone do not help much. The attacker needs real hash power to compete.',
          network: 'Network view',
          honestNodes: 'Honest nodes',
          attackerNodes: 'Attacker identities',
        }

  const content = (
    <div className="grid gap-5 xl:grid-cols-[1.08fr_0.92fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-rose-200">
            {copy.eyebrow}
          </p>
          <h3 className="mt-3 text-2xl font-semibold text-white">{copy.title}</h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">{copy.intro}</p>
          <div className="info-strip mt-5 rounded-[1.4rem] px-4 py-4 text-sm leading-7 text-slate-200">
            {copy.note}
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setSybilNodes((current) => current + 1)}
              className="glass-button rounded-full px-4 py-2 text-sm font-semibold text-rose-100"
            >
              {copy.addFake}
            </button>
            <button
              type="button"
              onClick={() => setSybilNodes((current) => Math.max(current - 1, 0))}
              className="glass-button rounded-full px-4 py-2 text-sm font-semibold text-slate-100"
            >
              {copy.removeFake}
            </button>
            <button
              type="button"
              onClick={() => setMiningCostEnabled((current) => !current)}
              className={[
                'rounded-full px-4 py-2 text-sm font-semibold transition',
                miningCostEnabled
                  ? 'border border-emerald-300/35 bg-emerald-500/[0.16] text-emerald-50'
                  : 'glass-button-primary text-white',
              ].join(' ')}
            >
              {miningCostEnabled ? copy.disableCost : copy.enableCost}
            </button>
            <button
              type="button"
              onClick={() => setAttackerCompute((current) => current + 6)}
              disabled={!miningCostEnabled}
              className="glass-button rounded-full px-4 py-2 text-sm font-semibold text-cyan-100 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {copy.addCompute}
            </button>
          </div>

          <div className="mt-6 overflow-hidden rounded-[1.25rem] bg-white/[0.02]">
            <div className="grid gap-0 sm:grid-cols-2">
              <MetricCard label={copy.honest} value={`${honestInfluence}`} />
              <MetricCard label={copy.attacker} value={`${attackerInfluence}`} />
            </div>
          </div>
        </div>

        <div className="stage-surface space-y-4 rounded-[1.35rem] p-5 text-white">
          <div
            className={[
              'rounded-[1.1rem] p-5',
              attackerDominates
                ? 'bg-rose-500/[0.08]'
                : 'bg-emerald-500/[0.08]',
            ].join(' ')}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
              {copy.result}
            </p>
            <p className="mt-3 text-2xl font-semibold text-white">
              {attackerDominates ? copy.dominates : copy.majority}
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-200">
              {attackerDominates ? copy.dominatesBody : copy.majorityBody}
            </p>
          </div>

          <div className="soft-divider border-t border-white/8 pt-4">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
              {copy.network}
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <NodeGroup
                label={copy.honestNodes}
                tone="sky"
                nodes={Array.from({ length: honestNodeCount }, (_, index) => `H${index + 1}`)}
              />
              <NodeGroup
                label={copy.attackerNodes}
                tone="rose"
                nodes={['A0', ...Array.from({ length: sybilNodes }, (_, index) => `S${index + 1}`)]}
              />
            </div>
          </div>
        </div>
      </div>
  )

  return embedded ? content : <section className="stage-surface rounded-[2rem] p-6">{content}</section>
}

function ByzantineSimulation({ locale, embedded = false }: { locale: Locale; embedded?: boolean }) {
  const [traitorIndex, setTraitorIndex] = useState<number | null>(2)
  const [leaderPlan, setLeaderPlan] = useState<Vote>('Attack')

  const inboxes = useMemo(
    () =>
      generalNames.map((receiver, receiverIndex) => {
        const messages = generalNames.map((sender, senderIndex) => ({
          sender,
          vote: getVote(senderIndex, receiverIndex, leaderPlan, traitorIndex),
        }))
        const attackVotes = messages.filter((message) => message.vote === 'Attack').length
        const retreatVotes = messages.length - attackVotes
        return { receiver, messages, decision: attackVotes >= retreatVotes ? 'Attack' : 'Retreat' }
      }),
    [leaderPlan, traitorIndex],
  )

  const consensusStable =
    new Set(
      inboxes
        .filter((entry) => generalNames.indexOf(entry.receiver) !== traitorIndex)
        .map((entry) => entry.decision),
    ).size === 1

  const copy =
    locale === 'ja'
      ? {
          eyebrow: 'Byzantine Generals Problem',
          title: '一部の参加者が異なるメッセージを送ると、分散合意は一気に難しくなる。',
          intro:
            '正直なノードは一つの判断にそろいたいが、悪意ある参加者は相手ごとに異なる指示を送れる。これこそが、分散合意が難しい理由である。',
          note:
            'ブロックチェーンは PoW、多数派、そして不正コストを組み合わせることで、この問題に部分的に対処する。',
          attack: 'Attack を送る',
          retreat: 'Retreat を送る',
          traitor: '裏切り役',
          honest: '正直',
          result: '合意状態',
          stable: '正直ノードはまだ一致している',
          shaky: '合意が不安定になっている',
          noTraitor: '裏切り役がいないため、全ノードは同じ命令を受け取る。',
          withTraitor:
            '悪意あるノードが相手ごとに異なる内容を送っている。多数派が残っても、全体は一つのきれいな物語を共有できない。',
          hears: '各ノードが受け取った内容',
          decides: '判断',
          attackVote: 'Attack',
          retreatVote: 'Retreat',
        }
      : {
          eyebrow: 'Byzantine Generals Problem',
          title: 'Consensus becomes hard when one participant tells different stories to different peers.',
          intro:
            'Honest nodes want one shared answer, but a malicious participant can send different messages to different peers. That is why agreement is hard in a distributed system.',
          note:
            'Blockchain only solves this partly. It mixes majority behavior with economic cost, so lying at scale becomes harder to maintain.',
          attack: 'Send Attack',
          retreat: 'Send Retreat',
          traitor: 'Traitor',
          honest: 'Honest',
          result: 'Consensus result',
          stable: 'Honest nodes still align',
          shaky: 'Consensus becomes unstable',
          noTraitor: 'No traitor is active, so every node receives the same plan.',
          withTraitor:
            'A malicious node is sending conflicting messages. Majority may survive, but the network no longer sees one clean story.',
          hears: 'What each node hears',
          decides: 'decides',
          attackVote: 'Attack',
          retreatVote: 'Retreat',
        }

  const content = (
    <div className="grid gap-5 xl:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-200">
            {copy.eyebrow}
          </p>
          <h3 className="mt-3 text-2xl font-semibold text-white">{copy.title}</h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">{copy.intro}</p>
          <div className="info-strip mt-5 rounded-[1.4rem] px-4 py-4 text-sm leading-7 text-slate-200">
            {copy.note}
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setLeaderPlan('Attack')}
              className={[
                'rounded-full px-4 py-2 text-sm font-semibold transition',
                leaderPlan === 'Attack'
                  ? 'glass-button-primary text-white'
                  : 'glass-button text-slate-100',
              ].join(' ')}
            >
              {copy.attack}
            </button>
            <button
              type="button"
              onClick={() => setLeaderPlan('Retreat')}
              className={[
                'rounded-full px-4 py-2 text-sm font-semibold transition',
                leaderPlan === 'Retreat'
                  ? 'glass-button-primary text-white'
                  : 'glass-button text-slate-100',
              ].join(' ')}
            >
              {copy.retreat}
            </button>
          </div>

          <div className="mt-6 grid gap-2 sm:grid-cols-5">
            {generalNames.map((general, index) => (
              <button
                key={general}
                type="button"
                onClick={() => setTraitorIndex((current) => (current === index ? null : index))}
                className={[
                  'rounded-[0.95rem] px-3 py-3.5 text-center transition',
                  traitorIndex === index
                    ? 'bg-rose-500/[0.08] text-rose-50 shadow-[inset_2px_0_0_0_rgba(253,164,175,0.86)]'
                    : 'bg-white/[0.03] text-slate-200 hover:bg-white/[0.05]',
                ].join(' ')}
              >
                <p className="text-sm font-semibold">{general}</p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.18em]">
                  {traitorIndex === index ? copy.traitor : copy.honest}
                </p>
              </button>
            ))}
          </div>
        </div>

        <div className="stage-surface space-y-4 rounded-[1.35rem] p-5 text-white">
          <div
            className={[
              'rounded-[1.1rem] p-5',
              consensusStable
                ? 'bg-emerald-500/[0.08]'
                : 'bg-amber-400/[0.08]',
            ].join(' ')}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
              {copy.result}
            </p>
            <p className="mt-3 text-2xl font-semibold text-white">
              {consensusStable ? copy.stable : copy.shaky}
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-200">
              {traitorIndex === null ? copy.noTraitor : copy.withTraitor}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
              {copy.hears}
            </p>
            <div className="mt-4 overflow-hidden rounded-[1.25rem] bg-white/[0.02]">
              {inboxes.map((inbox) => (
                <div
                  key={inbox.receiver}
                  className="status-row px-4 py-4 first:border-t-0"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold">{inbox.receiver}</p>
                    <span className="chip rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-200">
                      {copy.decides}{' '}
                      {inbox.decision === 'Attack' ? copy.attackVote : copy.retreatVote}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {inbox.messages.map((message) => (
                      <span
                        key={`${inbox.receiver}-${message.sender}`}
                        className={[
                          'rounded-full px-3 py-1 text-xs font-semibold',
                          message.vote === 'Attack'
                            ? 'bg-emerald-500/15 text-emerald-100'
                            : 'bg-rose-500/15 text-rose-100',
                        ].join(' ')}
                      >
                        {message.sender}:{' '}
                        {message.vote === 'Attack' ? copy.attackVote : copy.retreatVote}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
  )

  return embedded ? content : <section className="stage-surface rounded-[2rem] p-6">{content}</section>
}

function ConceptCard({
  title,
  text,
  tone,
}: {
  title: string
  text: string
  tone: 'sky' | 'violet' | 'emerald'
}) {
  const toneClass =
    tone === 'sky'
      ? 'text-cyan-50'
      : tone === 'violet'
        ? 'text-violet-50'
        : 'text-emerald-50'

  return (
    <div className={`status-row px-1 py-4 first:border-t-0 xl:px-4 ${toneClass}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.24em]">{title}</p>
      <p className="mt-3 text-sm leading-7">{text}</p>
    </div>
  )
}

function MetricCard({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="status-row px-4 py-4 first:border-t-0 sm:border-l sm:border-white/8 sm:first:border-l-0 sm:border-t-0">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{label}</p>
      <p className={['mt-2 text-2xl font-semibold text-white', mono ? 'font-mono' : ''].join(' ')}>
        {value}
      </p>
    </div>
  )
}

function NodeGroup({ label, tone, nodes }: { label: string; tone: 'sky' | 'rose'; nodes: string[] }) {
  return (
    <div className="rounded-[1rem] bg-white/[0.02] px-4 py-4">
      <p className={['text-sm font-semibold', tone === 'sky' ? 'text-cyan-50' : 'text-rose-50'].join(' ')}>
        {label}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {nodes.map((node) => (
          <span
            key={node}
            className={[
              'rounded-full px-3 py-1 text-xs font-semibold',
              tone === 'sky'
                ? 'bg-cyan-400/[0.14] text-cyan-50'
                : 'bg-rose-500/[0.14] text-rose-50',
            ].join(' ')}
          >
            {node}
          </span>
        ))}
      </div>
    </div>
  )
}

function getVote(
  senderIndex: number,
  receiverIndex: number,
  leaderPlan: Vote,
  traitorIndex: number | null,
): Vote {
  if (traitorIndex !== senderIndex) {
    return leaderPlan
  }

  return receiverIndex % 2 === 0 ? leaderPlan : leaderPlan === 'Attack' ? 'Retreat' : 'Attack'
}
