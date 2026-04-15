import type {
  ArchitectureTopic,
  LifecycleStageDefinition,
  LifecycleState,
  ProcessStepDefinition,
  RoleDefinition,
  ThesisArchitectureLayer,
} from '../types'

export const lifecycleStages: LifecycleStageDefinition[] = [
  {
    id: 'Manufactured',
    summary: 'The manufacturer creates the product and opens the first passport record.',
    detail: 'Identity, materials, and the initial trusted snapshot are registered at this stage.',
  },
  {
    id: 'Active',
    summary: 'The product is in use and the passport keeps collecting operational context.',
    detail: 'Ownership, warranty, usage, and compliance events accumulate during active service.',
  },
  {
    id: 'Maintenance',
    summary: 'Service or repair changes the product and must be captured as a governed event.',
    detail: 'A certified operator records replaced parts, inspections, and service outcomes here.',
  },
  {
    id: 'EndOfLife',
    summary: 'Recovery, resale, recycling, or disposal closes the main lifecycle path.',
    detail: 'The passport preserves the last auditable decision so downstream actors can verify it.',
  },
]

export const validLifecycleTransitions: Record<LifecycleState, LifecycleState[]> = {
  Manufactured: ['Active'],
  Active: ['Maintenance', 'EndOfLife'],
  Maintenance: ['Active', 'EndOfLife'],
  EndOfLife: [],
}

export const roleDefinitions: RoleDefinition[] = [
  {
    id: 'manufacturer',
    label: 'Manufacturer',
    description: 'Creates the original product passport and registers the first trusted state.',
    credential: 'Manufacturer SBT',
  },
  {
    id: 'user',
    label: 'User',
    description: 'Consumes the product and can confirm active usage or ownership-related events.',
    credential: 'Ownership-bound identity',
  },
  {
    id: 'repair shop',
    label: 'Repair operator',
    description: 'Adds certified maintenance records and can request valid service transitions.',
    credential: 'Certified repair SBT',
  },
  {
    id: 'recycler',
    label: 'Recycler',
    description: 'Closes the lifecycle when reuse, dismantling, or recycling is confirmed.',
    credential: 'Recovery operator SBT',
  },
  {
    id: 'regulator / auditor',
    label: 'Regulator / Auditor',
    description: 'Observes the record, reviews anomalies, and verifies whether the process remains auditable.',
    credential: 'Audit observer credential',
  },
]

export const architectureTopics: ArchitectureTopic[] = [
  {
    id: 'product',
    title: 'Product',
    shortLabel: 'Product',
    description:
      'This is the physical item in the real world. The digital system exists to describe and verify what happened to this item over time.',
    teachingPoint: 'A DPP starts with a real object, not with the blockchain itself.',
    positionClasses: 'left-3 top-1/2 -translate-y-1/2 md:left-6',
  },
  {
    id: 'dpp',
    title: 'DPP Data',
    shortLabel: 'DPP Data',
    description:
      'The Digital Product Passport stores readable business data such as materials, maintenance, compliance, and end-of-life information.',
    teachingPoint: 'The passport is the useful record people read and update across the lifecycle.',
    positionClasses: 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2',
  },
  {
    id: 'anchor',
    title: 'Blockchain Anchor',
    shortLabel: 'Anchor',
    description:
      'The blockchain stores a hash or proof of important passport snapshots so later tampering can be detected without putting every detail on-chain.',
    teachingPoint: 'Blockchain protects integrity; it is not the full data layer.',
    positionClasses: 'bottom-2 left-1/2 -translate-x-1/2 md:bottom-4',
  },
  {
    id: 'fsm',
    title: 'Lifecycle FSM',
    shortLabel: 'FSM',
    description:
      'A finite state machine keeps the lifecycle coherent by blocking impossible jumps and allowing only valid state transitions.',
    teachingPoint: 'Rules about valid progression are separate from hash integrity.',
    positionClasses: 'right-3 top-4 md:right-6 md:top-8',
  },
  {
    id: 'roles',
    title: 'Roles / Permissions',
    shortLabel: 'Roles',
    description:
      'Permissions decide who is allowed to create, service, or close records so the system reflects responsibility as well as chronology.',
    teachingPoint: 'Authorization is another layer that blockchain alone does not provide.',
    positionClasses: 'bottom-12 right-2 md:bottom-10 md:right-4',
  },
]

export const thesisArchitectureLayers: ThesisArchitectureLayer[] = [
  {
    id: 'storage',
    title: 'Storage Layer',
    shortLabel: 'Storage',
    summary: 'Persistent product state, ownership markers, trust-related values, and content hashes.',
    description:
      'The storage layer preserves the auditable state of the passport. It is responsible for stable identifiers, ownership binding, lifecycle state snapshots, trust score values, and references to off-chain metadata.',
    components: ['DPPStorage.sol', 'SBT token binding', 'metadata hash records'],
    responsibilities: [
      'Persist token identifiers and ownership-related state',
      'Keep lifecycle state and trust score snapshots stable',
      'Anchor hashes or pointers to lifecycle metadata',
    ],
    positionClasses: 'left-5 top-12 md:left-10',
  },
  {
    id: 'proxy',
    title: 'Proxy / Routing Layer',
    shortLabel: 'Proxy',
    summary: 'Single entry point that forwards requests to the correct logic module.',
    description:
      'The proxy layer acts as the controlled gateway of the system. It routes requests to the right logic modules and allows future extensibility without collapsing the whole architecture into one monolithic contract.',
    components: ['DPPProxy.sol', 'entry routing', 'module dispatch'],
    responsibilities: [
      'Receive external transition requests',
      'Dispatch calls to lifecycle or transfer logic',
      'Keep upgrade and modular routing boundaries explicit',
    ],
    positionClasses: 'right-5 top-12 md:right-10',
  },
  {
    id: 'logic',
    title: 'Logic Layer',
    shortLabel: 'Logic',
    summary: 'Core lifecycle rules, transfer logic, and transition validation.',
    description:
      'The logic layer contains the formal behavior of the thesis system. This includes FSM transition enforcement, role-bound actions, and business rules that decide whether a product event is structurally legal.',
    components: ['FSM_Module', 'Transfer_Module', 'permission rules'],
    responsibilities: [
      'Validate allowed lifecycle transitions',
      'Check who is permitted to perform each action',
      'Execute accepted operations in a consistent order',
    ],
    positionClasses: 'left-5 bottom-10 md:left-10',
  },
  {
    id: 'risk',
    title: 'Risk / Audit Layer',
    shortLabel: 'Risk',
    summary: 'Anomaly detection, audit triggers, and dynamic trust scoring.',
    description:
      'The risk and audit layer extends the thesis beyond static record keeping. It evaluates suspicious behavior, updates trust-oriented indicators, and supports the idea that a DPP should be both traceable and assessable.',
    components: ['AnomalyDetector', 'TrustEngine', 'audit escalation'],
    responsibilities: [
      'Check spatiotemporal or logical inconsistency before execution',
      'Update trust score signals after normal or suspicious events',
      'Mark records for review when abnormal behavior appears',
    ],
    positionClasses: 'right-5 bottom-10 md:right-10',
  },
]

export const thesisProcessSteps: ProcessStepDefinition[] = [
  {
    id: 'trigger',
    title: 'Trigger',
    titleJa: 'トリガー',
    summary: 'An operator requests a lifecycle transition and submits the event context.',
    detail:
      'The request includes who triggered the event, when it occurred, where it happened, and what proof or evidence should accompany the change.',
    outputs: ['transition request', 'timestamp', 'location / proof payload'],
    accent: 'sky',
  },
  {
    id: 'pre-check',
    title: 'Pre-check',
    titleJa: '事前検証',
    summary: 'The system compares the new request against previous records before accepting it.',
    detail:
      'An anomaly detector verifies whether the requested event is physically and logically consistent with the recent history of the product.',
    outputs: ['consistency result', 'anomaly flag', 'review signal'],
    accent: 'amber',
  },
  {
    id: 'scoring',
    title: 'Scoring',
    titleJa: '信頼度計算',
    summary: 'The trust engine updates the credibility score of the passport.',
    detail:
      'Instead of treating every event as equally trustworthy, the system updates a dynamic trust-oriented score to reflect normal behavior or suspicious deviation.',
    outputs: ['updated trust score', 'risk weight', 'credibility indicator'],
    accent: 'violet',
  },
  {
    id: 'execution',
    title: 'Execution',
    titleJa: '状態実行',
    summary: 'Only a valid and authorized request is executed by the logic layer.',
    detail:
      'If the FSM and permission checks succeed, the lifecycle state changes. If the request is suspicious, the process can be rejected or escalated for manual review.',
    outputs: ['state transition', 'policy decision', 'audit escalation when needed'],
    accent: 'emerald',
  },
  {
    id: 'metadata-update',
    title: 'Metadata Update',
    titleJa: 'メタデータ更新',
    summary: 'The passport metadata, hashes, and external references are synchronized.',
    detail:
      'The last stage updates off-chain metadata references, stores new hashes, and preserves the auditable trace that links product history to the digital record.',
    outputs: ['metadata pointer update', 'hash snapshot', 'audit-ready trace'],
    accent: 'slate',
  },
]
