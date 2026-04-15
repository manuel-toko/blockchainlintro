const trustProblemImage = new URL('../assets/image/l_bit).jpg', import.meta.url).href
const hashFunctionEnglish = new URL('../assets/image/ch02-hash-function-en.svg', import.meta.url).href
const blockHashEnglish = new URL('../assets/image/ch03-block-hash-en.svg', import.meta.url).href
const blocksLinkingPdf = new URL('../assets/image/ch04-blocks-linking-pdf.png', import.meta.url).href
const tamperEnglish = new URL('../assets/image/ch05-tamper-propagation-en.svg', import.meta.url).href
const miningRewardPdf = new URL('../assets/image/ch06-mining-reward-pdf.png', import.meta.url).href
const keysSignatureImg = new URL('../assets/image/QQ20260414-134602.png', import.meta.url).href
const digitalTwinConcept = new URL('../assets/image/Pasted image 20260130113330.png', import.meta.url).href
const dppArchitecture = new URL('../assets/image/Pasted image 20260130113357.png', import.meta.url).href
const dppLifecycle = new URL('../assets/image/Pasted image 20260130113414.png', import.meta.url).href
const dppSolutions = new URL('../assets/image/Pasted image 20260130113441.png', import.meta.url).href
const governanceEnglish = new URL('../assets/image/ch12-governance-en.svg', import.meta.url).href
const keyDerivationFromPdf = new URL('../assets/image/ch-summary-key-derivation-pdf.png', import.meta.url).href

export interface ChapterImageSpec {
  src: string
  alt: string
  label: string
  labelJa?: string
  caption: string
  captionJa?: string
  hintPath?: string
  objectPosition?: string
  tone?: 'diagram' | 'photo'
  imageHeight?: number
  sourceNote?: string
  sourceNoteJa?: string
}

export const chapterImages = {
  'trust-problem': {
    src: trustProblemImage,
    alt: 'A local trust comparison image contrasting centralized and distributed structures.',
    label: 'Trust context',
    labelJa: '信頼の背景',
    caption:
      'This local image frames the opening trust problem directly: one side depends on a central authority, while the other shows a distributed coordination structure.',
    captionJa:
      '中央集約型の記録と分散型の信頼レイヤを対比した英語版の図です。導入部を説明するときに、画面上へ他言語ラベルを残さずに済みます。',
    hintPath: '/src/assets/image/l_bit).jpg',
    objectPosition: 'center center',
    tone: 'diagram',
    imageHeight: 272,
    sourceNote:
      'Image reference: local image asset /src/assets/image/l_bit).jpg.',
    sourceNoteJa:
      '図版注記: 旧来の trust comparison visual をもとに、アプリ向けの英語版として /src/assets/image/ch01-trust-problem-en.svg を再作成しました。',
  },
  'hash-fundamentals': {
    src: hashFunctionEnglish,
    alt: 'A high-resolution English diagram showing hash as a function from input to digest.',
    label: 'Hash function view',
    labelJa: 'ハッシュ関数図',
    caption:
      'This high-resolution visual supports the key point of Chapter 2: hash is a function, so the same input returns the same digest.',
    captionJa:
      'この図は要点を単純に示します。ハッシュは関数であり、同じ入力は同じダイジェストを返し、入力が変われば結果も変わります。',
    hintPath: '/src/assets/image/ch02-hash-function-en.svg',
    objectPosition: 'center center',
    tone: 'diagram',
    imageHeight: 188,
    sourceNote:
      'Image reference: English SVG redrawn locally for higher on-screen clarity, with the local PDF "区块链教程-廖雪峰-2025-06-16.pdf" kept as the source reference.',
    sourceNoteJa:
      '図版注記: ローカル PDF「区块链教程-廖雪峰-2025-06-16.pdf」をもとに、英語版を /src/assets/image/ch02-hash-function-en.svg として再作成しました。',
  },
  'hash-playground': {
    src: blockHashEnglish,
    alt: 'A high-resolution English block-hash diagram showing structured block content flowing into a digest.',
    label: 'Block hash formula',
    labelJa: 'ブロックハッシュ図',
    caption:
      'This high-resolution companion visual makes the playground more concrete: the input is structured block content rather than a simple text string.',
    captionJa:
      'この補助図によってプレイグラウンドの意味がより具体的になります。入力は単なる文字列ではなく、ブロックヘッダとペイロードです。',
    hintPath: '/src/assets/image/ch03-block-hash-en.svg',
    objectPosition: 'center center',
    tone: 'diagram',
    imageHeight: 228,
    sourceNote:
      'Image reference: English SVG redrawn locally for higher on-screen clarity, with the local PDF "区块链教程-廖雪峰-2025-06-16.pdf" kept as the source reference.',
    sourceNoteJa:
      '図版注記: ローカル PDF「区块链教程-廖雪峰-2025-06-16.pdf」をもとに、英語版を /src/assets/image/ch03-block-hash-en.svg として再作成しました。',
  },
  'blocks-and-linking': {
    src: blocksLinkingPdf,
    alt: 'A PDF-derived chain diagram showing ordered blocks and previous-hash linking.',
    label: 'Blockchain structure',
    labelJa: 'チェーン構造',
    caption:
      'This local PDF image supports the linking chapter directly: every new block points back to the previous block hash.',
    captionJa:
      'この英語図版はチェーンのつながりを直接示します。新しいブロックは常に前のブロックハッシュを保持します。',
    hintPath: '/src/assets/image/ch04-blocks-linking-pdf.png',
    objectPosition: 'center center',
    tone: 'diagram',
    imageHeight: 252,
    sourceNote:
      'Image reference: adapted from the local PDF "区块链教程-廖雪峰-2025-06-16.pdf", extracted into /src/assets/image/ch04-blocks-linking-pdf.png.',
    sourceNoteJa:
      '図版注記: ローカル PDF「区块链教程-廖雪峰-2025-06-16.pdf」をもとに、英語版を /src/assets/image/ch04-blocks-linking-en.svg として再作成しました。',
  },
  'tamper-propagation': {
    src: tamperEnglish,
    alt: 'A high-resolution English diagram showing how tampering changes one hash and breaks later verification.',
    label: 'Tamper propagation',
    labelJa: '改ざん伝播',
    caption:
      'This high-resolution visual makes the break explicit: once one hash changes, later verification no longer matches the recorded chain.',
    captionJa:
      'この図は破綻を明確に見せます。ひとつのブロックが変わると、その後ろのハッシュは記録済みのチェーンと一致しなくなります。',
    hintPath: '/src/assets/image/ch05-tamper-propagation-en.svg',
    objectPosition: 'center center',
    tone: 'diagram',
    imageHeight: 184,
    sourceNote:
      'Image reference: English SVG redrawn locally for higher on-screen clarity, with the local PDF "区块链教程-廖雪峰-2025-06-16.pdf" kept as the source reference.',
    sourceNoteJa:
      '図版注記: ローカル PDF「区块链教程-廖雪峰-2025-06-16.pdf」をもとに、英語版を /src/assets/image/ch05-tamper-propagation-en.svg として再作成しました。',
  },
  'mining-consensus': {
    src: miningRewardPdf,
    alt: 'A PDF-derived mining diagram showing reward logic around a validated block.',
    label: 'Mining example',
    labelJa: 'マイニング図',
    caption:
      'This local PDF image supports the PoW explanation: miners keep trying candidates until a valid block can be accepted and rewarded.',
    captionJa:
      'この英語図版は PoW の説明を支えます。マイナーは nonce を変え続け、ハッシュが条件を満たしたときにブロックが受理されます。',
    hintPath: '/src/assets/image/ch06-mining-reward-pdf.png',
    objectPosition: 'center center',
    tone: 'diagram',
    imageHeight: 214,
    sourceNote:
      'Image reference: adapted from the local PDF "区块链教程-廖雪峰-2025-06-16.pdf", extracted into /src/assets/image/ch06-mining-reward-pdf.png.',
    sourceNoteJa:
      '図版注記: ローカル PDF「区块链教程-廖雪峰-2025-06-16.pdf」をもとに、英語版を /src/assets/image/ch06-mining-consensus-en.svg として再作成しました。',
  },
  'keys-and-signatures': {
    src: keysSignatureImg,
    alt: 'A local image showing private key, public key, and electronic signature flow.',
    label: 'Key and signature view',
    labelJa: '鍵と署名',
    caption:
      'This local image is closer to the source teaching material and shows the private-key / public-key signature flow in one complete reference view.',
    captionJa:
      'この英語図版では、署名、検証、所有証明をひとつの参照図にまとめ、章全体を読みやすくしています。',
    hintPath: '/src/assets/image/QQ20260414-134602.png',
    objectPosition: 'center center',
    tone: 'diagram',
    imageHeight: 252,
    sourceNote:
      'Image reference: local image asset /src/assets/image/QQ20260414-134602.png.',
    sourceNoteJa:
      '図版注記: ローカル PDF「区块链教程-廖雪峰-2025-06-16.pdf」をもとに、英語版を /src/assets/image/ch07-keys-signature-en.svg として再作成しました。',
  },
  limitations: {
    src: dppSolutions,
    alt: 'A comparison of platform-based, blockchain-based, and data-space-based DPP approaches.',
    label: 'DPP landscape',
    labelJa: 'DPP 比較図',
    caption:
      'This comparison works well for the limitations chapter because it shows that system design choices differ, and trust problems cannot be solved by storage location alone.',
    captionJa:
      'この比較図は限界の章に適しています。設計の選択肢が複数あり、保存場所だけでは信頼の問題を解決できないことを示します。',
    hintPath: '/src/assets/image/Pasted image 20260130113441.png',
    objectPosition: 'center center',
    tone: 'diagram',
    imageHeight: 236,
  },
  'what-is-dpp': {
    src: dppLifecycle,
    alt: 'A digital product passport lifecycle concept covering raw materials, manufacturing, logistics, retail, maintenance, and recycling.',
    label: 'DPP concept',
    labelJa: 'DPP 概念図',
    caption:
      'This lifecycle visual is the clearest way to explain DPP itself: the passport follows the product across its whole lifecycle rather than existing as a single code sticker.',
    captionJa:
      'このライフサイクル図は DPP そのものを説明するのに最も分かりやすい図です。パスポートは単なるコードではなく、製品の全ライフサイクルに沿って続きます。',
    hintPath: '/src/assets/image/Pasted image 20260130113414.png',
    objectPosition: 'center center',
    tone: 'diagram',
    imageHeight: 292,
  },
  architecture: {
    src: dppArchitecture,
    alt: 'A blockchain-based digital product passport architecture diagram showing user, blockchain, smart contract, and physical layers.',
    label: 'Architecture figure',
    labelJa: 'アーキテクチャ図',
    caption:
      'This figure anchors the architecture chapter by connecting the thesis model to a concrete blockchain-backed DPP deployment idea.',
    captionJa:
      'この図はアーキテクチャ章の基準点です。論文モデルを具体的なブロックチェーン対応 DPP 配置イメージと結び付けます。',
    hintPath: '/src/assets/image/Pasted image 20260130113357.png',
    objectPosition: 'center center',
    tone: 'diagram',
    imageHeight: 296,
  },
  'process-flow': {
    src: digitalTwinConcept,
    alt: 'A digital twin concept image connecting a physical product, NFC tag, smart contract, and soulbound token.',
    label: 'System concept',
    labelJa: 'システム概念図',
    caption:
      'This concept image works well beside the process chapter because it ties the physical product, identifier, smart-contract logic, and credentialed operator into one flow.',
    captionJa:
      'この概念図はプロセス章の補助図として有効です。物理製品、識別子、スマートコントラクト、資格付きオペレータをひとつの流れへ結び付けます。',
    hintPath: '/src/assets/image/Pasted image 20260130113330.png',
    objectPosition: 'center center',
    tone: 'diagram',
    imageHeight: 284,
  },
  governance: {
    src: governanceEnglish,
    alt: 'An English governance diagram showing role, SBT credential, transition rule, and audit trail.',
    label: 'Governance reference',
    labelJa: 'ガバナンス図',
    caption:
      'This English governance visual ties the final thesis ideas together: state transition, credentialed role, and audit review are all part of one control surface.',
    captionJa:
      'この英語図版は最終章の論点をひとつにまとめます。状態遷移、資格付きロール、監査レビューは同じ制御面の一部です。',
    hintPath: '/src/assets/image/ch12-governance-en.svg',
    objectPosition: 'center center',
    tone: 'diagram',
    imageHeight: 252,
    sourceNote:
      'Image reference: English redraw based on the local PDF "区块链教程-廖雪峰-2025-06-16.pdf", saved as /src/assets/image/ch12-governance-en.svg.',
    sourceNoteJa:
      '図版注記: ローカル PDF「区块链教程-廖雪峰-2025-06-16.pdf」をもとに、英語版を /src/assets/image/ch12-governance-en.svg として再作成しました。',
  },
  summary: {
    src: keyDerivationFromPdf,
    alt: 'A diagram showing derivation from private key to public key and address.',
    label: 'Key derivation',
    labelJa: '鍵導出',
    caption:
      'This technical figure remains available for summary reuse because it condenses identity, control, and address derivation into one view.',
    captionJa:
      'この技術図版は総括にも再利用できます。本人性、制御、アドレス導出をひとつの図へ凝縮しています。',
    hintPath: '/src/assets/image/ch-summary-key-derivation-pdf.png',
    objectPosition: 'center center',
    tone: 'diagram',
    imageHeight: 208,
    sourceNote:
      'Image reference: adapted from the local PDF "区块链教程-廖雪峰-2025-06-16.pdf", extracted into /src/assets/image/ch-summary-key-derivation-pdf.png.',
    sourceNoteJa:
      '図版注記: ローカル PDF「区块链教程-廖雪峰-2025-06-16.pdf」から抽出し、/src/assets/image/ch-summary-key-derivation-pdf.png として配置しました。',
  },
} satisfies Record<string, ChapterImageSpec>

export type ChapterImageId = keyof typeof chapterImages
