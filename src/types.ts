import type { ComponentType, ReactNode } from 'react'

export interface ChapterSection {
  title: string
  body: string
}

export interface ChapterImageSlot {
  key: string
  label: string
  labelJa?: string
  caption?: string
  captionJa?: string
  hintPath?: string
}

export interface ChapterContent {
  title: string
  titleJa?: string
  layout?: 'default' | 'intro'
  summary?: string
  summaryJa?: string
  sourceNote?: string
  sourceNoteJa?: string
  bullets: string[]
  bulletsJa?: string[]
  sections?: ChapterSection[]
  sectionsJa?: ChapterSection[]
  takeaway?: string
  takeawayJa?: string
  imageSlots?: ChapterImageSlot[]
  speakerNotes?: string[]
  speakerNotesJa?: string[]
  component?: ReactNode | ComponentType<{ locale?: Locale }>
  interactiveComponent?: ReactNode | ComponentType<{ locale?: Locale }>
}

export interface Chapter extends ChapterContent {
  id: string
}

export type Locale = 'en' | 'ja'
export type DrawingTool = 'pen' | 'highlighter' | 'eraser'

export type LifecycleState = 'Manufactured' | 'Active' | 'Maintenance' | 'EndOfLife'

export type Role =
  | 'manufacturer'
  | 'user'
  | 'repair shop'
  | 'recycler'
  | 'regulator / auditor'

export interface LifecycleStageDefinition {
  id: LifecycleState
  summary: string
  detail: string
}

export interface RoleDefinition {
  id: Role
  label: string
  description: string
  credential?: string
}

export interface ArchitectureTopic {
  id: 'product' | 'dpp' | 'anchor' | 'fsm' | 'roles'
  title: string
  shortLabel: string
  description: string
  teachingPoint: string
  positionClasses: string
}

export interface ThesisArchitectureLayer {
  id: 'storage' | 'proxy' | 'logic' | 'risk'
  title: string
  shortLabel: string
  summary: string
  description: string
  components: string[]
  responsibilities: string[]
  positionClasses: string
}

export interface ProcessStepDefinition {
  id: 'trigger' | 'pre-check' | 'scoring' | 'execution' | 'metadata-update'
  title: string
  titleJa?: string
  summary: string
  detail: string
  outputs: string[]
  accent: 'sky' | 'emerald' | 'amber' | 'violet' | 'slate'
}

export interface BlockData {
  index: number
  data: string
  previousHash: string
  hash: string
  isValid?: boolean
}
