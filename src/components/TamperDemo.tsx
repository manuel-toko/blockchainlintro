import { useMemo, useState } from 'react'
import type { BlockData, Locale } from '../types'
import { BlockCard } from './BlockCard'
import { createLinearChain, hashBlock } from '../utils/hash'

const originalEntries: string[] = [
  'Battery passport created',
  'Ownership moved to distributor',
  'Maintenance event recorded',
  'Recycling center receives product',
] as const

export function TamperDemo({ locale = 'en' }: { locale?: Locale }) {
  const originalBlocks = useMemo(() => createLinearChain(originalEntries), [])
  const [editedEntries, setEditedEntries] = useState<string[]>([...originalEntries])

  const tamperedBlocks = useMemo(() => {
    const recalculated: BlockData[] = []

    originalBlocks.forEach((block, index) => {
      const updatedBlock: BlockData = {
        ...block,
        data: editedEntries[index],
        hash: hashBlock({
          index: block.index,
          data: editedEntries[index],
          previousHash: block.previousHash,
        }),
      }

      if (index === 0) {
        updatedBlock.isValid = true
      } else {
        const previousBlock = recalculated[index - 1]
        const linkMatches = updatedBlock.previousHash === previousBlock.hash
        updatedBlock.isValid = previousBlock.isValid === true && linkMatches
      }

      recalculated.push(updatedBlock)
    })

    return recalculated
  }, [editedEntries, originalBlocks])

  const brokenCount = tamperedBlocks.filter((block) => block.isValid === false).length
  const editedCount = editedEntries.filter((entry, index) => entry !== originalEntries[index]).length

  const copy =
    locale === 'ja'
      ? {
          eyebrow: '改ざんは後続の整合性を壊す',
          title: '隠れた編集は、変更されたブロック以降の保存リンクを破壊する。',
          intro:
            'Block 2 または 3 を編集してみるとよい。そこに保存された previous hash は固定のままなので、後続ブロックは連続した履歴を証明できなくなる。',
          editedBlocks: '編集されたブロック',
          editedDesc: 'ユーザーが直接変更したブロック数。',
          brokenLinks: '壊れたリンク',
          brokenDesc: '後続で一致しなくなったブロック数。',
          broken: 'リンク破損',
          modified: '変更済み',
          valid: '正常',
          brokenFooter: (index: number) => `このブロックは古い previous hash を保持したままなので、Block ${index} を正しく検証できない。`,
          modifiedFooter: 'この記録が変更されたため、そのハッシュも即座に変化した。',
          validFooter: 'このブロックはまだチェーンと完全に一致している。',
          intact: 'リンク正常',
          dependencyBroken: '依存関係が破損',
        }
      : {
          eyebrow: 'Tampering propagates change',
          title: 'Hidden edits break the stored links after the changed block.',
          intro:
            'Edit block 2 or 3. Their stored previous hash values stay fixed, so later blocks can no longer prove an unbroken history.',
          editedBlocks: 'Edited blocks',
          editedDesc: 'Direct changes made by the user.',
          brokenLinks: 'Broken links',
          brokenDesc: 'Downstream blocks that no longer match.',
          broken: 'Broken link',
          modified: 'Modified',
          valid: 'Valid',
          brokenFooter: (index: number) => `This block still carries the old previous hash, so it can no longer verify Block ${index}.`,
          modifiedFooter: 'This record changed, so its own hash changed immediately.',
          validFooter: 'This block still matches the chain exactly.',
          intact: 'Link intact',
          dependencyBroken: 'Dependency broken',
        }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 xl:grid-cols-[1.08fr_0.92fr]">
        <div className="stage-surface rounded-[2rem] border border-rose-400/20 bg-[linear-gradient(180deg,rgba(244,63,94,0.12),rgba(255,255,255,0.025))] p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-rose-100">{copy.eyebrow}</p>
          <h3 className="mt-3 text-2xl font-semibold text-white">{copy.title}</h3>
          <p className="mt-3 text-sm leading-7 text-rose-50/85">{copy.intro}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="stage-surface rounded-[2rem] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">{copy.editedBlocks}</p>
            <p className="mt-3 text-3xl font-semibold text-white">{editedCount}</p>
            <p className="mt-2 text-sm text-slate-300">{copy.editedDesc}</p>
          </div>
          <div className="focus-surface rounded-[2rem] border border-rose-400/26 bg-[linear-gradient(180deg,rgba(244,63,94,0.12),rgba(8,12,22,0.12))] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">{copy.brokenLinks}</p>
            <p className="mt-3 text-3xl font-semibold text-rose-200">{brokenCount}</p>
            <p className="mt-2 text-sm text-slate-300">{copy.brokenDesc}</p>
          </div>
        </div>
      </div>

      <div className="stage-surface relative rounded-[2rem] p-5 sm:p-6">
        <div className="pointer-events-none absolute bottom-6 left-[2.15rem] top-6 w-px bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(251,113,133,0.55),rgba(255,255,255,0.06))]" />
        <div className="space-y-6">
          {tamperedBlocks.map((block, index) => {
            const canEdit = block.index === 2 || block.index === 3
            const isEdited = editedEntries[index] !== originalEntries[index]
            const label = block.isValid === false ? copy.broken : isEdited ? copy.modified : copy.valid

            return (
              <div key={block.index} className="relative space-y-4 pl-6">
                <span
                  className={[
                    'absolute left-0 top-10 h-4 w-4 rounded-full border',
                    block.isValid === false
                      ? 'border-rose-200/70 bg-rose-300 shadow-[0_0_18px_rgba(251,113,133,0.75)]'
                      : isEdited
                        ? 'border-cyan-200/70 bg-cyan-300 shadow-[0_0_16px_rgba(103,232,249,0.65)]'
                        : 'border-emerald-200/60 bg-emerald-300/90 shadow-[0_0_14px_rgba(110,231,183,0.32)]',
                  ].join(' ')}
                />
                <BlockCard
                  block={block}
                  editable={canEdit}
                  locale={locale}
                  onSelect={() => {
                    if (!canEdit) {
                      return
                    }

                    const field = document.activeElement
                    if (field instanceof HTMLElement) {
                      field.blur()
                    }
                  }}
                  onChange={
                    canEdit
                      ? (value) => {
                          setEditedEntries((current) => current.map((entry, entryIndex) => (entryIndex === index ? value : entry)))
                        }
                      : undefined
                  }
                  label={label}
                  tone={block.isValid === false ? 'invalid' : isEdited ? 'focus' : 'valid'}
                  footer={
                    block.isValid === false
                      ? copy.brokenFooter(index)
                      : isEdited
                        ? copy.modifiedFooter
                        : copy.validFooter
                  }
                />
                {index < tamperedBlocks.length - 1 ? (
                  <div className="flex items-center gap-3 pl-3 pr-2">
                    <span className={['h-px flex-1', tamperedBlocks[index + 1].isValid ? 'bg-white/12' : 'bg-rose-400/70'].join(' ')} />
                    <span
                      className={[
                        'chip rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] backdrop-blur',
                        tamperedBlocks[index + 1].isValid
                          ? 'border-white/10 bg-white/[0.04] text-slate-400'
                          : 'border-rose-300/40 bg-rose-500/[0.12] text-rose-100',
                      ].join(' ')}
                    >
                      {tamperedBlocks[index + 1].isValid ? copy.intact : copy.dependencyBroken}
                    </span>
                    <span className={['h-px flex-1', tamperedBlocks[index + 1].isValid ? 'bg-white/12' : 'bg-rose-400/70'].join(' ')} />
                  </div>
                ) : null}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
