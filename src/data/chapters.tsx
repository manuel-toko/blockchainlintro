import type { Chapter } from '../types'
import { ArchitectureView } from '../components/ArchitectureView'
import { BlockchainDemo } from '../components/BlockchainDemo'
import { HashFundamentalsIntro, TrustProblemIntro } from '../components/ChapterIntroPanels'
import { DPPOverview } from '../components/DPPOverview'
import { HashPlayground } from '../components/HashPlayground'
import { KeySystemChapter } from '../components/KeySystemChapter'
import { LifecycleGovernanceDemo } from '../components/LifecycleGovernanceDemo'
import { MiningConsensusChapter } from '../components/MiningConsensusChapter'
import { NarrativeIntroChapter } from '../components/NarrativeIntroChapter'
import { ProcessFlow } from '../components/ProcessFlow'
import { TamperDemo } from '../components/TamperDemo'

export const chapters: Chapter[] = [
  {
    id: 'trust-crisis',
    title: 'Trust Crisis',
    titleJa: '信頼危機',
    layout: 'intro',
    summary:
      'Begin with a real centralized-trust shock: when one ledger is treated as the only accepted truth, a failure of trust quickly becomes a system-wide crisis.',
    summaryJa:
      'まず集中型信頼の危機から始める。ひとつの台帳だけが唯一の真実として扱われるとき、その信頼の崩壊はすぐにシステム全体の危機へ変わる。',
    bullets: [
      'Use one familiar crisis scene to make the weakness of centralized trust immediately visible.',
      'Reveal that the deeper problem is dependence on one accepted ledger owner.',
      'Hand off from financial trust failure to the broader question of shared history and blockchain.',
    ],
    bulletsJa: [
      'ひとつの現実的な危機場面から始め、集中型信頼の弱点をすぐに見える形にする。',
      '本質的な問題が、唯一の台帳管理者への依存であることを示す。',
      '金融的な信頼崩壊から、共有履歴とブロックチェーンの問いへ橋渡しする。',
    ],
    speakerNotes: [
      'Treat this as the emotional and conceptual opening, not as a technical chapter.',
      'Pause after the first question line before explaining the centralized weakness.',
    ],
    speakerNotesJa: [
      'ここは技術章ではなく、感覚と問題意識を立ち上げる導入として使う。',
      '最初の問いを出した後は少し間を置いてから、集中型の弱点を説明する。',
    ],
    component: NarrativeIntroChapter,
  },
  {
    id: 'trust-problem',
    title: 'Trust Problem',
    titleJa: '信頼の問題',
    summary:
      'After the opening crisis scene, Chapter 1 explains blockchain first as a distributed-systems response: how can many participants share one ledger without relying on one administrator to define history?',
    sourceNote:
      'Reference framing: Distributed Systems Lecture 12, sections on centralized vs decentralized ledgers and blockchain basics.',
    bullets: [
      'Start from the difference between a centrally governed ledger and a shared ledger held by many participants.',
      'A system can be technically distributed at the server level and still be centralized if one administrator decides the accepted history.',
      'Blockchain matters because it changes who can observe, verify, and accept the shared record.',
    ],
    bulletsJa: [
      '製品は多くの主体を通過するが、その過程で履歴が密かに書き換えられてはならない。',
      '本質的な課題は保存だけではなく、重要な記録が改ざんされていないことを示す点にある。',
      'この発表はハッシュからブロックチェーンへ進み、最後に DPP の統治ロジックへつなげる。',
    ],
    speakerNotes: [
      'Open with a concrete product such as a battery, appliance, or garment.',
      'Frame the talk first as a trust problem, then as a technology problem.',
    ],
    speakerNotesJa: [
      '最初は電池や家電のような具体的な製品から入る。',
      '先に信頼の問題として提示し、その後に技術の話へ移る。',
    ],
    component: TrustProblemIntro,
  },
  {
    id: 'hash-fundamentals',
    title: 'Hash Fundamentals',
    titleJa: 'ハッシュの基礎',
    summary:
      'Before blockchain, solve one smaller problem first: if one record changes, can we notice it quickly without reading everything again?',
    bullets: [
      'Introduce hash as a simple tool first: it gives long input one short fingerprint.',
      'If the input stays the same, the fingerprint stays the same; if the input changes, the fingerprint changes too.',
      'That is why hash is useful for integrity checking, even though it is not the readable business record itself.',
    ],
    bulletsJa: [
      'ハッシュは任意の入力を固定長の指紋へ変換する。',
      '同じ入力から再計算することで、元データが変化したかどうかを確認できる。',
      'ハッシュは完全性確認には有効だが、可読な業務データそのものではない。',
    ],
    speakerNotes: [
      'Use the word fingerprint before using cryptographic terminology.',
      'Separate integrity checking from readable lifecycle meaning.',
    ],
    speakerNotesJa: [
      '最初は暗号用語よりも「指紋」という比喩を使う。',
      '完全性確認と、読めるライフサイクル情報を分けて説明する。',
    ],
    component: HashFundamentalsIntro,
  },
  {
    id: 'hash-playground',
    title: 'Hash Playground',
    titleJa: 'ハッシュ実演',
    bullets: [
      'Small input differences can create large output differences.',
      'That sensitivity makes hashes useful for tamper detection.',
      'A hash is easy to compute forward, but not useful for reconstructing the original text.',
    ],
    bulletsJa: [
      '入力のわずかな違いでも、出力には大きな差が現れる。',
      'この敏感さが改ざん検知に役立つ。',
      'ハッシュは順方向には計算しやすいが、元の文章を復元する道具にはならない。',
    ],
    speakerNotes: [
      'Edit one character live and show how many output positions change.',
      'Use this chapter to make one-way behavior intuitive without math.',
    ],
    speakerNotesJa: [
      '一文字だけ変えて、出力がどれだけ変わるかを見せる。',
      '数式なしで一方向性の感覚を伝える。',
    ],
    component: HashPlayground,
  },
  {
    id: 'blocks-and-linking',
    title: 'Blocks And Linking',
    titleJa: 'ブロックと連結',
    summary:
      'This chapter explains blockchain first as a linked data structure. Consensus comes later; here the focus is on why one changed block forces downstream hashes to change as well.',
    summaryJa:
      'この章では、まずブロックチェーンを連結データ構造として説明する。合意形成は次章の論点であり、ここでは一つの変更が後続ハッシュへ伝播する理由に集中する。',
    bullets: [
      'Each block stores data together with the previous block hash, so the ledger becomes one linked chain.',
      'Editing one block changes its own hash immediately and breaks the reference used by later blocks.',
      'That propagation explains tamper evidence, but it does not yet explain who is allowed to append the next block.',
    ],
    bulletsJa: [
      '各ブロックはデータと直前ブロックのハッシュを保存するため、台帳全体が一つの連結鎖になる。',
      '一つのブロックを編集するとそのハッシュが変わり、後続ブロックの参照整合性が崩れる。',
      'この伝播が改ざん検知の基礎になるが、まだ「誰が次のブロックを書くか」は説明していない。',
    ],
    speakerNotes: [
      'Separate structure from consensus here: first show the chain, then raise the question of who writes the next block.',
      'Edit a middle block and narrate the dependency cascade forward.',
    ],
    speakerNotesJa: [
      'ここでは構造と合意形成を分けて説明し、まず連結鎖を示した後に「誰が次のブロックを書くのか」という問いを出す。',
      '途中のブロックを編集し、依存関係が前方へ伝播することを実況する。',
    ],
    component: BlockchainDemo,
  },
  {
    id: 'tamper-propagation',
    title: 'Tamper Propagation',
    titleJa: '改ざんの伝播',
    bullets: [
      'If a stored block is edited without updating everything after it, the chain becomes inconsistent.',
      'That mismatch exposes where trust was lost.',
      'Blockchain does not magically prevent all edits; it makes hidden edits visible.',
    ],
    bulletsJa: [
      '保存済みブロックを後続まで更新せずに編集すると、チェーンは不整合になる。',
      'その不一致が、どこで信頼が失われたかを示す。',
      'ブロックチェーンは魔法の防止策ではなく、隠れた改ざんを見える形にする。',
    ],
    speakerNotes: [
      'Say explicitly that tampering propagates downstream.',
      'Call the broken link a verification failure, not magic prevention.',
    ],
    speakerNotesJa: [
      '改ざんは下流へ伝播すると明言する。',
      '壊れたリンクは検証失敗であり、魔法的な防止ではないと示す。',
    ],
    component: TamperDemo,
  },
  {
    id: 'mining-consensus',
    title: 'Mining, Consensus, And Attacks',
    titleJa: 'マイニング・合意形成・攻撃',
    summary:
      'After understanding the chain structure, the next question is how a distributed network decides which new block to accept. This chapter introduces PoW, mentions PoS, and explains why cost matters for trust.',
    summaryJa:
      '連結構造を理解した後の次の問いは、分散ネットワークがどの新しいブロックを受け入れるかである。この章では PoW を中心に、PoS にも触れながら、なぜコストが信頼に関係するのかを説明する。',
    bullets: [
      'Consensus is the rule that decides which candidate block becomes the next accepted block.',
      'Proof of Work searches for a valid nonce under a difficulty target, which makes rewriting history computationally expensive.',
      'Proof of Stake is a lower-energy alternative that selects validators by stake, but introduces different governance tradeoffs.',
      'Sybil attacks and Byzantine behavior show why identity alone is not enough in distributed trust systems.',
    ],
    bulletsJa: [
      '合意形成は、どの候補ブロックを次の正当なブロックとして認めるかを決める規則である。',
      'Proof of Work は難易度条件を満たす nonce を探索し、履歴改ざんを計算的に高価にする。',
      'Proof of Stake はステークに基づいて検証者を選ぶ低エネルギーな代替案だが、別のガバナンス上のトレードオフを持つ。',
      'Sybil 攻撃や Byzantine 問題は、分散信頼において単なる ID だけでは不十分であることを示す。',
    ],
    speakerNotes: [
      'Open with the question "who gets to write the next block?" and then place PoW and PoS as answers.',
      'Mine a block live first, then move to Sybil and Byzantine so cost and agreement become concrete.',
    ],
    speakerNotesJa: [
      '最初に「誰が次のブロックを書くのか」という問いを置き、その答えとして PoW と PoS を位置付ける。',
      'まず採掘実演を見せ、その後に Sybil と Byzantine へ移って、コストと合意の意味を具体化する。',
    ],
    component: MiningConsensusChapter,
  },
  {
    id: 'keys-and-signatures',
    title: 'Public And Private Keys',
    titleJa: '公開鍵と秘密鍵',
    bullets: [
      'A public key is the visible identity or address, while the private key is the secret signing power.',
      'Ownership in blockchain systems means the ability to produce a valid signature.',
      'Assets can move without a central authority because signatures prove control cryptographically.',
    ],
    bulletsJa: [
      '公開鍵は見える ID やアドレスであり、秘密鍵は署名を作るための秘密の力である。',
      'ブロックチェーンでの所有とは、有効な署名を作れる能力を意味する。',
      '署名が支配権を暗号学的に示すため、中央管理者なしで資産移転が成立する。',
    ],
    speakerNotes: [
      'Treat the public key as the visible lock and the private key as the secret key.',
      'Show a valid signature first, then tamper with the message and verify again.',
    ],
    speakerNotesJa: [
      '公開鍵を見える錠前、秘密鍵をそれを開ける鍵として説明する。',
      '先に正しい署名を見せ、その後メッセージを変えて失敗を見せる。',
    ],
    component: KeySystemChapter,
  },
  {
    id: 'limitations',
    title: 'Why DPP Matters / Centralized Limits',
    titleJa: 'なぜ DPP が必要か / 集中型の限界',
    summary:
      'The thesis begins from a lifecycle-governance problem: sustainability, repair, reuse, recycling, and compliance all require product information that remains trustworthy across many stakeholders and many years.',
    summaryJa:
      '本論文の出発点はライフサイクル統治の問題である。持続可能性、修理、再利用、リサイクル、コンプライアンスはいずれも、多数の主体と長い時間をまたいで信頼できる製品情報を必要とする。',
    bullets: [
      'Lifecycle transparency matters because environmental and regulatory decisions depend on trustworthy product records.',
      'Traditional centralized databases create tampering risk, fragmentation, and weak long-term trust.',
      'Manufacturers, users, repair operators, recyclers, and regulators do not naturally trust one central editor.',
      'The thesis problem is therefore governed trust across the whole lifecycle, not only storage.',
    ],
    bulletsJa: [
      '環境判断や規制判断は信頼できる製品記録に依存するため、ライフサイクル透明性が重要になる。',
      '従来の集中型データベースは、改ざんリスク、情報断片化、長期的な信頼の弱さを生みやすい。',
      '製造者、利用者、修理事業者、リサイクル事業者、規制主体は、一つの中央編集者を自然には信頼しない。',
      'したがって論文の課題は単なる保存ではなく、ライフサイクル全体にわたる統治された信頼である。',
    ],
    sections: [
      {
        title: 'Research background',
        body:
          'Digital Product Passports are increasingly discussed in sustainability regulation because products must remain traceable across design, use, repair, reuse, and end-of-life stages.',
      },
      {
        title: 'Centralized-system weakness',
        body:
          'A centralized product database can store records, but it does not easily convince independent stakeholders that those records stayed unchanged and fairly governed over time.',
      },
      {
        title: 'Lifecycle fragmentation',
        body:
          'Lifecycle data are usually distributed across manufacturers, operators, repair entities, and recyclers. That fragmentation weakens visibility and auditability.',
      },
      {
        title: 'Thesis framing',
        body:
          'This thesis therefore treats DPP as a trust architecture problem: preserving readable lifecycle history while reducing tampering risk and governance ambiguity.',
      },
    ],
    sectionsJa: [
      {
        title: '研究背景',
        body:
          'DPP は持続可能性規制の文脈で重要性を増している。製品は設計、利用、修理、再利用、廃棄まで追跡可能でなければならない。',
      },
      {
        title: '集中型システムの弱点',
        body:
          '集中型データベースは記録を保存できても、その記録が長期にわたって改ざんされず、公正に管理されていたことを複数主体へ納得させるのは難しい。',
      },
      {
        title: 'ライフサイクル情報の断片化',
        body:
          '実際には情報は製造者、利用者、修理事業者、リサイクル事業者に分散しており、可視性と監査可能性を弱めている。',
      },
      {
        title: '論文の問題設定',
        body:
          'そのため本論文は DPP を信頼アーキテクチャの問題として扱い、可読な履歴を保ちつつ改ざんリスクと統治の曖昧さを減らす方法を問う。',
      },
    ],
    imageSlots: [
      {
        key: 'limitations',
        label: 'Policy / lifecycle context',
        labelJa: '政策 / ライフサイクル文脈',
        caption:
          'Insert a sustainability, compliance, repair, or circular-economy context image here.',
        captionJa: '持続可能性、規制、修理、循環経済の文脈画像をここに配置する。',
        hintPath: '/image/ch08-dpp-context.webp',
      },
    ],
    takeaway:
      'The thesis starts from a governance problem: a useful DPP must preserve long-term lifecycle trust across multiple actors, not merely store data in one place.',
    takeawayJa:
      '本論文の出発点は統治の問題である。有用な DPP は、単に一か所へ保存するのではなく、多主体にまたがる長期的なライフサイクル信頼を保たなければならない。',
  },
  {
    id: 'what-is-dpp',
    title: 'What DPP Is And Why Blockchain Is Relevant',
    titleJa: 'DPP とは何か、なぜブロックチェーンが関係するのか',
    summary:
      'A DPP is a structured lifecycle information passport. Blockchain matters because it strengthens traceability, tamper resistance, and auditability, but it is only one layer inside the wider DPP system.',
    summaryJa:
      'DPP は構造化されたライフサイクル情報パスポートである。ブロックチェーンは追跡可能性、改ざん耐性、監査可能性を強化するが、DPP 全体の一層にすぎない。',
    bullets: [
      'DPP is a lifecycle information passport, not just a QR code attached to a product.',
      'A useful passport can contain materials, manufacturing, maintenance, compliance, and recycling information.',
      'Blockchain contributes traceability and tamper resistance for important lifecycle snapshots.',
      'Lifecycle meaning, permissions, and process control still belong to the broader DPP architecture.',
    ],
    bulletsJa: [
      'DPP は単なる QR コードではなく、製品のライフサイクル情報パスポートである。',
      '有用なパスポートには、材料、製造、保守、適合性、リサイクル情報が含まれる。',
      'ブロックチェーンは重要なライフサイクル断面に対して追跡可能性と改ざん耐性を与える。',
      'ライフサイクルの意味付け、権限、プロセス制御は、より広い DPP アーキテクチャに属する。',
    ],
    imageSlots: [
      {
        key: 'what-is-dpp',
        label: 'DPP concept illustration',
        labelJa: 'DPP 概念図',
        caption: 'Insert a DPP concept diagram or lifecycle passport illustration here.',
        captionJa: 'DPP 概念図またはライフサイクルパスポート図をここに配置する。',
        hintPath: '/image/ch09-dpp-definition.webp',
      },
    ],
    takeaway:
      'Blockchain is positioned here as an integrity and audit layer inside DPP, not as a substitute for lifecycle semantics and governance.',
    takeawayJa:
      'ここでのブロックチェーンは、ライフサイクル意味論や統治の代替ではなく、DPP 内部の完全性・監査レイヤーとして位置付けられる。',
    component: DPPOverview,
  },
  {
    id: 'architecture',
    title: 'Proposed Thesis Architecture',
    titleJa: '提案システムアーキテクチャ',
    summary:
      'The proposed DPP system separates persistence, routing, logic, and risk governance. This layered structure makes the system easier to explain, govern, and extend.',
    summaryJa:
      '提案 DPP システムは、永続化、ルーティング、ロジック、リスク統治を分離する。この層構造により、説明、統治、拡張がしやすくなる。',
    bullets: [
      'The storage layer keeps lifecycle data and anchors.',
      'The proxy or routing layer coordinates requests and external system access.',
      'The logic layer evaluates business rules, transitions, and lifecycle actions.',
      'The risk or audit layer observes anomalies, trust signals, and governance outcomes.',
    ],
    bulletsJa: [
      'ストレージ層はライフサイクルデータとアンカーを保持する。',
      'プロキシ / ルーティング層はリクエストと外部システム接続を調整する。',
      'ロジック層は業務規則、状態遷移、ライフサイクル行為を評価する。',
      'リスク / 監査層は異常、信頼シグナル、統治結果を観測する。',
    ],
    imageSlots: [
      {
        key: 'architecture',
        label: 'Architecture diagram',
        labelJa: 'アーキテクチャ図',
        caption: 'Insert the 4-layer system architecture diagram here.',
        captionJa: '4 層システムアーキテクチャ図をここに配置する。',
        hintPath: '/image/ch10-architecture.webp',
      },
    ],
    takeaway:
      'The architecture thesis is that blockchain works best as one governed layer inside a wider lifecycle-control system.',
    takeawayJa:
      'アーキテクチャ上の主張は、ブロックチェーンはより広いライフサイクル制御システムの中の一層として最も有効に機能するという点にある。',
    component: ArchitectureView,
  },
  {
    id: 'process-flow',
    title: 'Core Lifecycle Flow / System Process',
    titleJa: 'コアライフサイクルフロー / システム処理',
    summary:
      'The operational center of the thesis is a controlled lifecycle process: trigger, pre-check, scoring, execution, and metadata update.',
    summaryJa:
      '論文の運用上の中心は、Trigger、Pre-check、Scoring、Execution、Metadata update から成る制御されたライフサイクル処理である。',
    bullets: [
      'A lifecycle event first enters the system as a trigger.',
      'Pre-checks validate role, current state, and minimum record consistency.',
      'Scoring or anomaly logic estimates trust risk before execution.',
      'Execution and metadata update finalize the new lifecycle snapshot.',
    ],
    bulletsJa: [
      'ライフサイクルイベントはまず trigger としてシステムへ入る。',
      'Pre-check は役割、現在状態、最低限の記録整合性を確認する。',
      'Scoring または異常判定ロジックは実行前に信頼リスクを推定する。',
      'Execution と metadata update によって新しいライフサイクル断面が確定する。',
    ],
    imageSlots: [
      {
        key: 'process-flow',
        label: 'Lifecycle process diagram',
        labelJa: 'ライフサイクル処理図',
        caption: 'Insert the end-to-end process flow illustration here.',
        captionJa: 'エンドツーエンドの処理フロー図をここに配置する。',
        hintPath: '/image/ch11-process-flow.webp',
      },
    ],
    takeaway:
      'The contribution is not only storage integrity, but a governed operational pipeline for lifecycle change.',
    takeawayJa:
      'ここでの貢献は保存完全性だけでなく、ライフサイクル変化を統治する運用パイプラインにある。',
    component: ProcessFlow,
  },
  {
    id: 'governance',
    title: 'FSM, SBT Permissions, And Contribution',
    titleJa: 'FSM・SBT 権限・研究貢献',
    summary:
      'The final chapter combines legal lifecycle transitions, role-backed authority, trust-oriented scoring, and the thesis contribution statement.',
    summaryJa:
      '最終章では、合法なライフサイクル遷移、役割に裏付けられた権限、信頼指向スコアリング、そして論文の貢献を一体として示す。',
    bullets: [
      'FSM rules ensure that lifecycle transitions follow legal and operational order.',
      'SBT-backed roles show who is authorized to perform each lifecycle action.',
      'Trust scoring and anomaly observation strengthen governance beyond simple storage integrity.',
      'ZKP can be presented as future work rather than a core mechanism of the current prototype.',
    ],
    bulletsJa: [
      'FSM 規則は、ライフサイクル遷移が法的・運用的な順序に従うことを保証する。',
      'SBT に裏付けられた役割は、各アクションを誰が実行できるかを示す。',
      '信頼スコアリングと異常観測は、単純な保存完全性を超えて統治を強化する。',
      'ZKP は現プロトタイプの中心機構ではなく、今後の拡張として位置付けられる。',
    ],
    imageSlots: [
      {
        key: 'governance',
        label: 'FSM / identity / contribution visual',
        labelJa: 'FSM / ID / 貢献図',
        caption: 'Insert an FSM, credential, or contribution illustration here.',
        captionJa: 'FSM、認証情報、研究貢献図をここに配置する。',
        hintPath: '/image/ch12-governance.webp',
      },
    ],
    takeaway:
      'The thesis contribution is a DPP architecture that combines readable lifecycle records with blockchain-backed integrity, governed transitions, and role-based trust.',
    takeawayJa:
      '本論文の貢献は、可読なライフサイクル記録と、ブロックチェーンに裏付けられた完全性、統治された遷移、役割ベースの信頼を統合した DPP アーキテクチャにある。',
    component: LifecycleGovernanceDemo,
  },
]
