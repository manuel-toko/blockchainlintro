import { useMemo, useState } from 'react'
import type { Locale } from '../types'
import { BlockCard } from './BlockCard'
import { createLinearChain } from '../utils/hash'

const initialEntries: string[] = [
  'Cotton batch registered',
  'Factory converted raw material to fabric',
  'Retail shipment recorded',
  'Consumer purchase noted',
]

export function BlockchainDemo({ locale = 'en' }: { locale?: Locale }) {
  const [entries, setEntries] = useState<string[]>([...initialEntries])
  const [selectedIndex, setSelectedIndex] = useState(1)

  const blocks = useMemo(() => createLinearChain(entries), [entries])
  const selectedBlock = blocks[selectedIndex]
  const impactedBlocks = blocks.length - selectedIndex

  const copy =
    locale === 'ja'
      ? {
          eyebrow: 'ブロックチェーンの基本構造',
          title: 'まずは「ハッシュで連結された台帳」として理解する。',
          intro:
            'この章の中心は PoW ではなく、まずブロックチェーンがどんなデータ構造なのかを掴むことです。各ブロックは前のブロックのハッシュを保持するため、一か所の変更が後続ブロックへ伝播します。',
          linkedTitle: '1. 連結構造',
          linkedBody:
            'ブロックチェーンは独立した記録の山ではありません。各ブロックが直前ブロックのハッシュを持つことで、履歴全体が一本の鎖になります。',
          missingTitle: '2. まだ足りないもの',
          missingBody:
            'ただし、構造だけでは「次のブロックを誰が追加するか」は決まりません。分散環境では、この点を解くために合意形成が必要になります。',
          consensusTitle: 'PoW / PoS が解く問い',
          consensusBody:
            'PoW や PoS はハッシュ連結そのものではなく、「どの候補ブロックをネットワークが正当とみなすか」を決めるための仕組みです。',
          pow: 'PoW: 計算コストで履歴改ざんを高価にする',
          pos: 'PoS: 保有量ベースで検証者を選ぶ別案',
          activeDependency: '現在の依存関係',
          dependencyBody: `このブロックを編集すると ${impactedBlocks} 個のブロックに影響します。後続ブロックは直前ハッシュに依存しているためです。`,
          edited: '編集されたブロック',
          recomputed: '再計算されたブロック',
          genesis: '起点',
          linked: '連結済み',
          editedFooter: 'ここで新しいハッシュが発生し、その影響が後続へ伝わります。',
          unchangedFooter: 'このブロックは編集点より前にあるため変化しません。',
          linkStable: (next: number, current: number) =>
            `Block ${next} は Block ${current} のハッシュを保存しています。`,
          linkChanged: (next: number) =>
            `Block ${next} はこのハッシュに依存するため再計算されます。`,
          recomputedFooter: (index: number) =>
            `このブロックは Block ${index} のハッシュに依存するため、自動的に再計算されます。`,
        }
      : {
          eyebrow: 'Blockchain as a data structure',
          title:
            'Start by thinking of blockchain as a shared ledger where each page points to the page before it.',
          intro:
            'Before talking about mining, first look at the shape of the ledger. Each block remembers the hash of the block before it. That simple rule is what connects many records into one history.',
          linkedTitle: '1. Linked structure',
          linkedBody:
            'A blockchain is not just a pile of separate records. Each block keeps a short summary of the block before it, so the pages stay connected.',
          missingTitle: '2. What is still missing',
          missingBody:
            'This still does not answer one basic question: who gets to write the next block? In a shared network, that question becomes the consensus problem.',
          consensusTitle: 'What PoW and PoS solve',
          consensusBody:
            'Proof of Work and Proof of Stake are answers to that next question. They help the network decide which new block should be accepted.',
          pow: 'PoW: uses work and cost to make cheating expensive',
          pos: 'PoS: uses stake to choose validators with less energy use',
          activeDependency: 'Active dependency',
          dependencyBody: `Editing this block affects ${impactedBlocks} later block${impactedBlocks > 1 ? 's' : ''}, because each later block depends on the block before it.`,
          edited: 'Edited block',
          recomputed: 'Recomputed',
          genesis: 'Genesis',
          linked: 'Linked',
          editedFooter: 'This is the source of change. Its new hash must be propagated forward.',
          unchangedFooter: 'This block is before the edit, so it stays unchanged.',
          linkStable: (next: number, current: number) =>
            `Block ${next} stores Block ${current}'s hash.`,
          linkChanged: (next: number) =>
            `Block ${next} recomputes because it stores this hash.`,
          recomputedFooter: (index: number) =>
            `This block depends on Block ${index}'s hash, so it recalculates automatically.`,
        }

  return (
    <div className="space-y-6">
      <div className="stage-surface rounded-[2rem] p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">
          {copy.eyebrow}
        </p>
        <h3 className="mt-3 text-2xl font-semibold text-white">{copy.title}</h3>
        <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-300">{copy.intro}</p>

        <div className="mt-6 grid gap-4 xl:grid-cols-[1fr_1fr_1.1fr]">
          <div className="flat-section rounded-[1.6rem] p-5">
            <p className="text-sm font-semibold text-white">{copy.linkedTitle}</p>
            <p className="mt-3 text-sm leading-7 text-slate-300">{copy.linkedBody}</p>
          </div>
          <div className="flat-section rounded-[1.6rem] p-5">
            <p className="text-sm font-semibold text-white">{copy.missingTitle}</p>
            <p className="mt-3 text-sm leading-7 text-slate-300">{copy.missingBody}</p>
          </div>
          <div className="focus-surface rounded-[1.6rem] p-5 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
              {copy.consensusTitle}
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-200">{copy.consensusBody}</p>
            <div className="mt-4 space-y-2">
              <div className="status-row px-1 py-3 text-sm text-slate-100">{copy.pow}</div>
              <div className="status-row px-1 py-3 text-sm text-slate-100">{copy.pos}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.08fr_0.92fr]">
        <div className="stage-surface rounded-[2rem] p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">
            {copy.activeDependency}
          </p>
          <p className="mt-3 text-2xl font-semibold text-white">Block {selectedBlock.index}</p>
          <p className="mt-3 text-sm leading-7 text-slate-300">{copy.dependencyBody}</p>
        </div>

        <div className="flat-section rounded-[2rem] p-6">
          <p className="text-sm font-semibold text-white">Hash link</p>
          <p className="mt-3 break-all font-mono text-sm text-slate-200">
            {selectedBlock.previousHash}
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-300">
            {locale === 'ja'
              ? 'この参照値が変わると、次のブロック側でも整合性を保つためにハッシュを更新しなければなりません。'
              : 'When this value changes, the next block must also update. That is why one edit can ripple forward through the chain.'}
          </p>
        </div>
      </div>

      <div className="stage-surface relative rounded-[2rem] p-5 sm:p-6">
        <div className="pointer-events-none absolute bottom-6 left-[2.15rem] top-6 w-px bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(103,232,249,0.45),rgba(255,255,255,0.06))]" />
        <div className="space-y-6">
          {blocks.map((block, index) => (
            <div key={block.index} className="relative space-y-4 pl-6">
              <span
                className={[
                  'absolute left-0 top-10 h-4 w-4 rounded-full border',
                  index === selectedIndex
                    ? 'border-cyan-200/70 bg-cyan-300 shadow-[0_0_18px_rgba(103,232,249,0.8)]'
                    : index > selectedIndex
                      ? 'border-amber-200/60 bg-amber-300/90 shadow-[0_0_16px_rgba(252,211,77,0.45)]'
                      : 'border-emerald-200/60 bg-emerald-300/90 shadow-[0_0_14px_rgba(110,231,183,0.32)]',
                ].join(' ')}
              />
              <BlockCard
                block={block}
                editable
                locale={locale}
                onChange={(value) => {
                  setSelectedIndex(index)
                  setEntries((current) =>
                    current.map((entry, entryIndex) => (entryIndex === index ? value : entry)),
                  )
                }}
                onSelect={() => setSelectedIndex(index)}
                tone={
                  index === selectedIndex ? 'focus' : index > selectedIndex ? 'affected' : 'valid'
                }
                label={
                  index === selectedIndex
                    ? copy.edited
                    : index > selectedIndex
                      ? copy.recomputed
                      : index === 0
                        ? copy.genesis
                        : copy.linked
                }
                footer={
                  index === selectedIndex
                    ? copy.editedFooter
                    : index > selectedIndex
                      ? copy.recomputedFooter(index)
                      : copy.unchangedFooter
                }
              />
              {index < blocks.length - 1 ? (
                <LinkSegment
                  highlighted={index >= selectedIndex}
                  label={
                    index >= selectedIndex
                      ? copy.linkChanged(blocks[index + 1].index)
                      : copy.linkStable(blocks[index + 1].index, block.index)
                  }
                />
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

interface LinkSegmentProps {
  highlighted?: boolean
  label: string
}

function LinkSegment({ highlighted = false, label }: LinkSegmentProps) {
  return (
    <div className="flex items-center gap-3 pl-3 pr-2">
      <span className={['h-px flex-1', highlighted ? 'bg-cyan-300/70' : 'bg-white/12'].join(' ')} />
      <span
        className={[
          'chip rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] backdrop-blur',
          highlighted
            ? 'border-cyan-300/28 bg-cyan-400/[0.1] text-cyan-50'
            : 'border-white/10 bg-white/[0.04] text-slate-400',
        ].join(' ')}
      >
        {label}
      </span>
      <span className={['h-px flex-1', highlighted ? 'bg-cyan-300/70' : 'bg-white/12'].join(' ')} />
    </div>
  )
}
