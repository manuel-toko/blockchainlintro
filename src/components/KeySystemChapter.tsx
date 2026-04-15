import { useMemo, useState } from 'react'
import type { Locale } from '../types'
import {
  createMockSignature,
  generateMockKeyPair,
  type MockKeyPair,
  verifyMockSignature,
} from '../utils/mockCrypto'

type CredentialChoice = 'none' | 'owner' | 'outsider'

export function KeySystemChapter({ locale = 'en' }: { locale?: Locale }) {
  const [ownerPair, setOwnerPair] = useState<MockKeyPair>(() => generateMockKeyPair('owner'))
  const [outsiderPair, setOutsiderPair] = useState<MockKeyPair>(() => generateMockKeyPair('outsider'))
  const [message, setMessage] = useState('Transfer battery passport asset to service provider.')
  const [signature, setSignature] = useState('')
  const [verificationResult, setVerificationResult] = useState<{ valid: boolean; message: string } | null>(null)
  const [assetOwner, setAssetOwner] = useState<'owner' | 'outsider'>('owner')
  const [credentialChoice, setCredentialChoice] = useState<CredentialChoice>('none')

  const copy =
    locale === 'ja'
      ? {
          concept1: '公開鍵 = 身元',
          concept1Body: '公開鍵は外から見えるアドレスであり、誰が署名したかを検証するために使われる。',
          concept2: '秘密鍵 = 支配権',
          concept2Body: '秘密鍵は秘匿される。これを持つ者だけが有効な署名を作れる。',
          concept3: '中央管理者は不要',
          concept3Body: '所有権は中央機関の許可ではなく、暗号署名によって証明される。',
          keyGenerator: '鍵生成',
          keyTitle: '鍵ペアは、暗号的な身元と制御権を作り出す。',
          keyIntro:
            'ブロックチェーンでは身元は暗号的に表現される。公開鍵は見える鍵穴やアドレス、秘密鍵は有効署名を作る秘密の鍵として機能する。',
          walletA: 'ウォレット A を生成',
          walletB: 'ウォレット B を生成',
          publicKey: '公開鍵',
          publicKeySub: '見える鍵穴 / 公開アドレス',
          privateKey: '秘密鍵',
          privateKeySub: '秘密の鍵 / 署名権限',
          signing: '署名デモ',
          signingTitle: '所有権とは、メッセージに署名できる能力である。',
          sign: '署名',
          verify: '検証',
          noSig: 'まだ署名が存在しない。先にメッセージへ署名すること。',
          validSig: '署名は有効。公開鍵により、このメッセージが所有者によって署名されたと確認できる。',
          invalidSig: '署名は無効。メッセージが変更されたか、署名が一致しなくなっている。',
          signatureOutput: '署名出力',
          signatureHint: 'メッセージに署名すると、ここに模擬署名が表示される。',
          verifyResult: '検証結果',
          verifyHint: '検証では公開鍵を見える身元として使い、署名がメッセージに一致するかを確認する。',
          ownership: '所有権デモ',
          ownershipTitle: '現在の所有者の秘密鍵だけが資産を移転できる。',
          ownershipIntro:
            '異なる資格を試してみるとよい。正しい秘密鍵がなければ移転は拒否され、正しい鍵があれば中央管理者なしで所有者が変わる。',
          noKey: '鍵なし',
          walletAKey: 'ウォレット A の鍵',
          walletBKey: 'ウォレット B の鍵',
          tryTransfer: '移転を試す',
          resetAsset: '資産をリセット',
          transferPrompt: '資格を選択して資産移転を試す。',
          denied: '移転拒否。選択した資格は現在の所有者と一致しない。',
          accepted: (from: string, to: string) => `移転承認。資産は ${from} から ${to} に移動した。`,
          reset: '所有権をウォレット A に戻した。',
          digitalAsset: 'デジタル資産',
          currentOwner: '現在の所有者',
          result: '結果',
          batteryNft: 'バッテリー・パスポート NFT',
          keepSecret: 'これは秘密にすべき情報である。教材では説明のためにのみ表示している。',
          sharePublic: 'これは公開してよく、どの ID が行動しているかを他者が確認できる。',
          walletAName: 'ウォレット A',
          walletBName: 'ウォレット B',
        }
      : {
          concept1: 'Public key = identity',
          concept1Body: 'The public key is the visible address. Others use it to verify who signed.',
          concept2: 'Private key = control',
          concept2Body: 'The private key stays secret. Whoever holds it can produce valid signatures.',
          concept3: 'No central authority needed',
          concept3Body: 'Ownership is proven by signatures, not by asking a central system for permission.',
          keyGenerator: 'Key Generator',
          keyTitle: 'A key pair creates cryptographic identity and control.',
          keyIntro:
            'In blockchain systems, identity is cryptographic. The public key acts like an open lock or visible address, while the private key is the secret key that can produce valid signatures.',
          walletA: 'Generate Wallet A',
          walletB: 'Generate Wallet B',
          publicKey: 'Public key',
          publicKeySub: 'Open lock / visible address',
          privateKey: 'Private key',
          privateKeySub: 'Secret key / signing power',
          signing: 'Signing Demo',
          signingTitle: 'Ownership means the ability to sign a message.',
          sign: 'Sign',
          verify: 'Verify',
          noSig: 'No signature exists yet. Sign the message first.',
          validSig: 'Signature accepted. The public key verifies that the owner signed this exact message.',
          invalidSig: 'Signature rejected. The message changed or the signature no longer matches.',
          signatureOutput: 'Signature output',
          signatureHint: 'Sign the message to create a simulated signature.',
          verifyResult: 'Verification result',
          verifyHint: 'Verification uses the public key as the visible identity and checks whether the signature still matches the message.',
          ownership: 'Ownership Demo',
          ownershipTitle: "Only the current owner's private key can transfer the asset.",
          ownershipIntro:
            'Try different credentials. Without the correct private key, the transfer is denied. With the correct key, the asset changes owner without any central authority approving it.',
          noKey: 'No key',
          walletAKey: 'Wallet A key',
          walletBKey: 'Wallet B key',
          tryTransfer: 'Try transfer',
          resetAsset: 'Reset asset',
          transferPrompt: 'Select a credential and try to transfer the asset.',
          denied: 'Transfer denied. The selected credential does not match the current owner.',
          accepted: (from: string, to: string) => `Transfer accepted. The asset moved from ${from} to ${to}.`,
          reset: 'Ownership reset to Wallet A.',
          digitalAsset: 'Digital asset',
          currentOwner: 'Current owner',
          result: 'Result',
          batteryNft: 'Battery Passport NFT',
          keepSecret: 'Keep this secret. In the tutorial it is visible only for teaching purposes.',
          sharePublic: 'This can be shared publicly so others know which identity is acting.',
          walletAName: 'Wallet A',
          walletBName: 'Wallet B',
        }

  const registry = useMemo(() => [ownerPair, outsiderPair], [ownerPair, outsiderPair])
  const activeOwnerLabel = assetOwner === 'owner' ? copy.walletAName : copy.walletBName
  const nextOwnerLabel = assetOwner === 'owner' ? copy.walletBName : copy.walletAName
  const [ownershipMessage, setOwnershipMessage] = useState(copy.transferPrompt)

  const resetDerivedState = () => {
    setSignature('')
    setVerificationResult(null)
    setAssetOwner('owner')
    setCredentialChoice('none')
    setOwnershipMessage(copy.transferPrompt)
  }

  return (
    <div className="space-y-5">
      <section className="stage-surface rounded-[2.1rem] p-6 sm:p-7">
        <div className="grid gap-6 xl:grid-cols-[1.06fr_0.94fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#6ee7a4]">{copy.keyGenerator}</p>
            <h3 className="mt-3 text-[2.2rem] font-bold leading-tight text-white">{copy.keyTitle}</h3>
            <p className="mt-4 max-w-3xl text-[1.08rem] leading-8 text-slate-200">{copy.keyIntro}</p>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  setOwnerPair(generateMockKeyPair('owner-refresh'))
                  resetDerivedState()
                }}
                className="glass-button-primary rounded-full px-5 py-2.5 text-sm font-semibold text-white"
              >
                {copy.walletA}
              </button>
              <button
                type="button"
                onClick={() => {
                  setOutsiderPair(generateMockKeyPair('outsider-refresh'))
                  resetDerivedState()
                }}
                className="glass-button rounded-full px-5 py-2.5 text-sm font-semibold text-slate-100"
              >
                {copy.walletB}
              </button>
            </div>

            <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-white/6 bg-white/[0.02]">
              <div className="grid gap-0 xl:grid-cols-3">
                <ConceptCard title={copy.concept1} text={copy.concept1Body} tone="emerald" />
                <ConceptCard title={copy.concept2} text={copy.concept2Body} tone="amber" />
                <ConceptCard title={copy.concept3} text={copy.concept3Body} tone="slate" />
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <KeyDisplayCard title={copy.publicKey} subtitle={copy.publicKeySub} value={ownerPair.publicKey} tone="emerald" helper={copy.sharePublic} />
            <KeyDisplayCard title={copy.privateKey} subtitle={copy.privateKeySub} value={ownerPair.privateKey} tone="amber" helper={copy.keepSecret} secret />
          </div>
        </div>
      </section>

      <section className="stage-surface rounded-[2.1rem] p-6 sm:p-7">
        <div className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#6ee7a4]">{copy.signing}</p>
            <h3 className="mt-3 text-[2rem] font-bold leading-tight text-white">{copy.signingTitle}</h3>
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              rows={4}
              className="glass-input mt-4 min-h-[7.6rem] w-full resize-none px-4 py-4 text-[1.02rem] leading-8 text-white outline-none transition"
            />
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  setSignature(createMockSignature(message, ownerPair.privateKey))
                  setVerificationResult(null)
                }}
                className="glass-button-primary rounded-full px-5 py-2.5 text-sm font-semibold text-white"
              >
                {copy.sign}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!signature) {
                    setVerificationResult({ valid: false, message: copy.noSig })
                    return
                  }

                  const isValid = verifyMockSignature(message, signature, ownerPair.publicKey, registry)
                  setVerificationResult({
                    valid: isValid,
                    message: isValid ? copy.validSig : copy.invalidSig,
                  })
                }}
                className="glass-button rounded-full px-5 py-2.5 text-sm font-semibold text-slate-100"
              >
                {copy.verify}
              </button>
            </div>
          </div>

          <div className="focus-surface space-y-4 rounded-[1.7rem] p-5 text-white">
            <div className="info-strip rounded-[1.4rem] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">{copy.signatureOutput}</p>
              <p className="mt-3 break-all font-mono text-[1.02rem] leading-8 text-slate-100">{signature || copy.signatureHint}</p>
            </div>

            <div className={['info-strip rounded-[1.4rem] border p-5', verificationResult?.valid ? 'border-emerald-300/28 bg-emerald-500/[0.08]' : verificationResult ? 'border-rose-300/28 bg-rose-500/[0.08]' : 'border-white/8 bg-white/[0.03]'].join(' ')}>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">{copy.verifyResult}</p>
              <p className="mt-3 text-[1.02rem] leading-8 text-slate-200">{verificationResult?.message || copy.verifyHint}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="stage-surface rounded-[2.1rem] p-6 sm:p-7">
        <div className="grid gap-6 xl:grid-cols-[1.04fr_0.96fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#6ee7a4]">{copy.ownership}</p>
            <h3 className="mt-3 text-[2rem] font-bold leading-tight text-white">{copy.ownershipTitle}</h3>
            <p className="mt-3 text-[1.04rem] leading-8 text-slate-200">{copy.ownershipIntro}</p>

            <div className="flat-section mt-5 grid gap-2 rounded-[1.45rem] p-2 sm:grid-cols-3">
              <CredentialButton active={credentialChoice === 'none'} label={copy.noKey} onClick={() => setCredentialChoice('none')} />
              <CredentialButton active={credentialChoice === 'owner'} label={copy.walletAKey} onClick={() => setCredentialChoice('owner')} />
              <CredentialButton active={credentialChoice === 'outsider'} label={copy.walletBKey} onClick={() => setCredentialChoice('outsider')} />
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  const activeOwnerChoice: CredentialChoice = assetOwner === 'owner' ? 'owner' : 'outsider'

                  if (credentialChoice !== activeOwnerChoice) {
                    setOwnershipMessage(copy.denied)
                    return
                  }

                  setAssetOwner((current) => (current === 'owner' ? 'outsider' : 'owner'))
                  setOwnershipMessage(copy.accepted(activeOwnerLabel, nextOwnerLabel))
                }}
                className="glass-button-primary rounded-full px-5 py-2.5 text-sm font-semibold text-white"
              >
                {copy.tryTransfer}
              </button>
              <button
                type="button"
                onClick={() => {
                  setAssetOwner('owner')
                  setCredentialChoice('none')
                  setOwnershipMessage(copy.reset)
                }}
                className="glass-button rounded-full px-5 py-2.5 text-sm font-semibold text-slate-100"
              >
                {copy.resetAsset}
              </button>
            </div>
          </div>

          <div className="focus-surface space-y-4 rounded-[1.7rem] p-5 text-white">
            <div className="info-strip rounded-[1.4rem] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">{copy.digitalAsset}</p>
              <p className="mt-3 text-[2rem] font-bold text-white">{copy.batteryNft}</p>
              <p className="mt-3 text-[1.04rem] text-slate-200">
                {copy.currentOwner}: <span className="font-semibold text-white">{activeOwnerLabel}</span>
              </p>
              <p className="mt-2 break-all font-mono text-sm text-slate-400">{assetOwner === 'owner' ? ownerPair.publicKey : outsiderPair.publicKey}</p>
            </div>

            <div className="info-strip rounded-[1.4rem] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">{copy.result}</p>
              <p className="mt-3 text-[1.02rem] leading-8 text-slate-200">{ownershipMessage}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function ConceptCard({ title, text, tone }: { title: string; text: string; tone: 'amber' | 'emerald' | 'slate' }) {
  const toneClass =
    tone === 'emerald'
      ? 'text-[#d8ffe7]'
      : tone === 'amber'
        ? 'text-amber-50'
        : 'text-slate-100'

  return (
    <div className={`status-row px-4 py-5 first:border-t-0 xl:px-5 ${toneClass}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.24em]">{title}</p>
      <p className="mt-3 text-[1.01rem] leading-8">{text}</p>
    </div>
  )
}

function KeyDisplayCard({ title, subtitle, value, tone, helper }: { title: string; subtitle: string; value: string; tone: 'emerald' | 'amber'; helper: string; secret?: boolean }) {
  const toneClass = tone === 'emerald' ? 'border-emerald-300/20 bg-emerald-500/[0.06] text-emerald-50' : 'border-amber-300/20 bg-amber-400/[0.06] text-amber-50'
  return (
    <div className={`flat-section rounded-[1.5rem] border p-5 ${toneClass}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.24em]">{title}</p>
      <p className="mt-2 text-[1rem] font-semibold">{subtitle}</p>
      <p className="mt-4 break-all font-mono text-[1.02rem] leading-8">{value}</p>
      <p className="mt-3 text-sm leading-7">{helper}</p>
    </div>
  )
}

function CredentialButton({ active, label, onClick }: { active: boolean; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={['rounded-[1.1rem] border px-4 py-3 text-sm font-semibold transition', active ? 'border-emerald-300/26 bg-emerald-500/[0.12] text-emerald-50' : 'border-transparent bg-transparent text-slate-200 hover:border-white/10 hover:bg-white/[0.04]'].join(' ')}
    >
      {label}
    </button>
  )
}
