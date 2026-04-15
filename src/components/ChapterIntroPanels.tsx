import type { Locale } from '../types'

export function TrustProblemIntro({ locale = 'en' }: { locale?: Locale }) {
  const copy =
    locale === 'ja'
      ? {
          questionTitle: '管理者が一人しかいない共有台帳では、参加者は本当に同じ履歴を信じ続けられるのか。',
          answerTitle: 'ブロックチェーンは、まず分散システムの問題に対する答えとして理解すると分かりやすい。',
          answerBody:
            '中央集権型のシステムでも、サーバ自体は複数に分散していることが多い。しかし履歴の正しさを最終的に決める管理者が一人しかいなければ、その台帳は依然として集中管理である。ブロックチェーンは、共有台帳を複数の参加者で持ち合い、改ざんや削除を皆で監視することで、この前提を変えようとする。',
          answerNote:
            'ここでは DPP にはまだ入らない。まずは中央集権型の台帳と、自律分散型の共有台帳の違いを押さえる。',
        }
      : {
          questionTitle:
            'In a shared system with only one trusted administrator, can every participant really keep trusting the same history?',
          answerTitle:
            'Blockchain is easiest to introduce first as a distributed-systems answer, not as a DPP concept.',
          answerBody:
            'Many modern systems are already distributed at the server level, but their ledger is still centrally governed because one administrator decides which history is valid. Blockchain changes that premise. The ledger is shared across participants, tampering is harder to hide, and record acceptance no longer depends on one editor alone.',
          answerNote:
            'This chapter stays at the distributed-systems level first. DPP will enter later as one application built on top of the same trust idea.',
        }

  return (
    <div className="grid items-start gap-5 xl:grid-cols-[1.02fr_0.98fr]">
      <div className="question-shell stage-surface flex min-h-[18rem] items-center overflow-hidden rounded-[2.1rem] px-6 py-8 sm:px-8 sm:py-10">
        <div className="question-copy-reveal max-w-[39rem]">
          <h3 className="question-headline text-[2.34rem] font-semibold leading-[1.02] tracking-[-0.05em] text-white sm:text-[2.72rem] xl:text-[3rem]">
            {copy.questionTitle}
          </h3>
        </div>
      </div>

      <div className="stage-surface flex h-full flex-col justify-center rounded-[2.1rem] px-6 py-7 sm:px-8 sm:py-8">
        <h3 className="max-w-[33rem] text-[1.62rem] font-semibold leading-[1.16] tracking-[-0.03em] text-white sm:text-[1.85rem]">
          {copy.answerTitle}
        </h3>
        <p className="mt-4 max-w-[34rem] text-[1.06rem] leading-8 text-slate-200/90 sm:text-[1.12rem]">
          {copy.answerBody}
        </p>
        <div className="info-strip mt-6 max-w-[31rem] rounded-[1.2rem] px-4 py-4">
          <p className="text-[0.98rem] leading-7 text-slate-300 sm:text-[1.02rem]">{copy.answerNote}</p>
        </div>
      </div>
    </div>
  )
}

export function HashFundamentalsIntro({ locale = 'en' }: { locale?: Locale }) {
  const copy =
    locale === 'ja'
      ? {
          questionLabel: '次の問い',
          questionTitle: 'もし記録の一部が書き換えられたら、全文を読み直さずにすぐ気づけるだろうか。',
          steps: [
            {
              title: '入力',
              body: 'まずは読みやすいデータを考える。製品記録、一つのメッセージ、一つの取引などでよい。',
            },
            {
              title: 'ハッシュ関数',
              body: 'ハッシュは、その入力を短い固定長のダイジェストへ変換する関数である。',
            },
            {
              title: '比較',
              body: '保存済みのダイジェストと再計算したダイジェストが一致するかを見れば、内容が変わったかを素早く確かめられる。',
            },
          ],
          answerLabel: '面白い答え',
          answerTitle: '長い記録を毎回読み直す代わりに、短い指紋を比べればよい。',
          answerBody:
            '同じ入力なら同じ出力になり、入力が変われば出力も変わる。だからハッシュは、改ざん検知を短い比較へ圧縮できる道具として役に立つ。',
          functionLabel: 'Hash as a function',
          functionBody:
            'ハッシュはまず関数として理解するのが分かりやすい。入力 x を受け取り、固定長のダイジェスト h(x) を返す。同じ入力なら同じ結果になり、入力が変われば結果も変化する。',
          expression: 'h(x) = SHA-256(x)',
          expressionNote: '簡略化すると: h(x) -> fixed-size digest',
        }
      : {
          questionLabel: 'Next question',
          questionTitle: 'If one record is edited, can we notice it quickly without rereading the whole file every time?',
          steps: [
            {
              title: 'Input',
              body: 'Start with some readable data: a product record, one message, or one transaction.',
            },
            {
              title: 'Hash function',
              body: 'A hash is a function that turns that input into one short fixed-size digest.',
            },
            {
              title: 'Comparison',
              body: 'If the saved digest and the new digest still match, the underlying content probably stayed the same.',
            },
          ],
          answerLabel: 'Interesting answer',
          answerTitle: 'Instead of rereading a long record, compare one short fingerprint.',
          answerBody:
            'The same input gives the same output, while a changed input gives a different digest. That is why a hash is useful for tamper detection: it compresses integrity checking into one short comparison.',
          functionLabel: 'Hash as a function',
          functionBody:
            'A hash should be introduced first as a function. It takes an input x and returns a fixed-size digest h(x). The same input gives the same result, while a changed input gives a different digest.',
          expression: 'h(x) = SHA-256(x)',
          expressionNote: 'In simplified form: h(x) -> fixed-size digest.',
        }

  return (
    <div className="space-y-5">
      <div className="question-shell stage-surface overflow-hidden rounded-[2rem] px-6 py-7 sm:px-8 sm:py-9">
        <div className="question-copy-reveal max-w-[44rem]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.3em] text-slate-500">
            {copy.questionLabel}
          </p>
          <h3 className="question-headline mt-5 text-[2rem] font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-[2.28rem]">
            {copy.questionTitle}
          </h3>
        </div>
      </div>

      <div className="stage-surface grid gap-4 rounded-[2rem] p-5 md:grid-cols-3">
        {copy.steps.map((step, index) => (
          <div key={step.title} className="flat-section rounded-[1.45rem] p-5">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#1DB954]/20 text-[0.82rem] font-semibold text-[#ccffdd]">
                {index + 1}
              </span>
              <p className="text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-[#8ff0ba]">
                {step.title}
              </p>
            </div>
            <p className="mt-4 text-[1rem] leading-8 text-slate-300">{step.body}</p>
          </div>
        ))}

        <div className="focus-surface md:col-span-3 rounded-[1.7rem] px-5 py-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#1DB954] shadow-[0_0_12px_rgba(29,185,84,0.45)]" />
            <p className="text-[12px] font-semibold uppercase tracking-[0.28em] text-slate-500">
              {copy.answerLabel}
            </p>
          </div>
          <h3 className="mt-4 max-w-[32rem] text-[1.44rem] font-semibold leading-[1.2] tracking-[-0.022em] text-white sm:text-[1.58rem]">
            {copy.answerTitle}
          </h3>
          <p className="mt-4 max-w-[44rem] text-[1.03rem] leading-8 text-slate-200/90 sm:text-[1.08rem]">
            {copy.answerBody}
          </p>

          <div className="soft-divider mt-6 border-t border-white/8 pt-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8ff0ba]">{copy.functionLabel}</p>
            <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="font-mono text-[1.2rem] text-white sm:text-[1.32rem]">{copy.expression}</div>
              <div className="chip rounded-full px-3 py-1 text-[0.78rem] font-semibold text-[#d8ffe7]">
                {copy.expressionNote}
              </div>
            </div>
            <p className="mt-4 max-w-[42rem] text-[1rem] leading-8 text-slate-200">{copy.functionBody}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
