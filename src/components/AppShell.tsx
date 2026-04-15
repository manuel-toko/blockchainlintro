import type { ReactNode } from 'react'
import type { DrawingTool, Locale } from '../types'
import { ParticleBackground } from './ParticleBackground'
import { PresentationInkLayer } from './PresentationInkLayer'

interface AppShellProps {
  sidebar: ReactNode
  children: ReactNode
  progress: number
  progressLabel: string
  chapterCounter: string
  sidebarCompact: boolean
  presentationMode: boolean
  showNotes: boolean
  locale: Locale
  drawingEnabled: boolean
  drawingTool: DrawingTool
  drawingColor: string
  onToggleLocale: () => void
  onToggleDrawing: () => void
  onSelectDrawingTool: (tool: DrawingTool) => void
  onSelectDrawingColor: (color: string) => void
  onTogglePresentationMode: () => void
  onToggleNotes: () => void
  onToggleSidebarCompact: () => void
  drawingResetKey: string
}

export function AppShell({
  sidebar,
  children,
  progress,
  progressLabel,
  chapterCounter,
  sidebarCompact,
  presentationMode,
  showNotes,
  locale,
  drawingEnabled,
  drawingTool,
  drawingColor,
  onToggleLocale,
  onToggleDrawing,
  onSelectDrawingTool,
  onSelectDrawingColor,
  onTogglePresentationMode,
  onToggleNotes,
  onToggleSidebarCompact,
  drawingResetKey,
}: AppShellProps) {
  const penColors = ['#67e8f9', '#f87171', '#facc15', '#f8fafc']
  const copy =
    locale === 'ja'
      ? {
          navLabel: 'ナビゲーション',
          railLabel: 'チャプターレール',
          notesOn: 'ノートを隠す',
          notesOff: 'ノートを表示',
          inkOn: '描画を終了',
          inkOff: 'プレゼン描画',
          inkLabel: 'プレゼン描画',
          pen: '色鉛筆',
          highlighter: '蛍光ペン',
          eraser: '直前の線を削除',
          colorLabel: '色',
          presentationOn: '発表モードを終了',
          presentationOff: '発表モード',
          localeButton: 'EN',
          sidebarOpen: '開く',
          sidebarRail: 'レール',
        }
      : {
          navLabel: 'Navigation',
          railLabel: 'Chapter Rail',
          notesOn: 'Hide notes',
          notesOff: 'Show notes',
          inkOn: 'Close ink',
          inkOff: 'Presenter ink',
          inkLabel: 'Presenter ink',
          pen: 'Color pencil',
          highlighter: 'Highlighter',
          eraser: 'Undo stroke',
          colorLabel: 'Color',
          presentationOn: 'Exit presentation',
          presentationOff: 'Presentation mode',
          localeButton: '日本語',
          sidebarOpen: 'Open',
          sidebarRail: 'Rail',
        }

  return (
    <div className={['relative min-h-screen', presentationMode ? 'presentation-mode' : ''].join(' ')}>
      <ParticleBackground />
      <div className="pointer-events-none fixed inset-0 z-[2] bg-[linear-gradient(180deg,rgba(0,0,0,0.015),rgba(0,0,0,0.14))]" />

      <div className="relative z-10 min-h-screen px-3 py-3 sm:px-5 sm:py-5 xl:px-8 xl:py-6">
        {!presentationMode ? (
          <div
            className={[
              'fixed inset-0 z-30 xl:hidden transition duration-300',
              sidebarCompact ? 'pointer-events-none opacity-0' : 'pointer-events-auto opacity-100',
            ].join(' ')}
          >
            <button
              type="button"
              aria-label="Close navigation"
              onClick={onToggleSidebarCompact}
              className="absolute inset-0 bg-black/55 backdrop-blur-[4px]"
            />
            <aside className="absolute inset-y-3 left-3 w-[min(23rem,calc(100vw-1.5rem))] min-h-0 overflow-hidden rounded-[1.7rem] bg-[linear-gradient(180deg,rgba(26,26,26,0.5),rgba(10,10,10,0.72))] px-3 py-4 text-slate-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_28px_80px_-56px_rgba(0,0,0,0.72)] backdrop-blur-[18px]">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-500">
                    {copy.navLabel}
                  </p>
                  <p className="mt-2 text-[1rem] font-semibold text-white/90">{copy.railLabel}</p>
                </div>
                <button
                  type="button"
                  onClick={onToggleSidebarCompact}
                  className="glass-button flex h-11 w-11 items-center justify-center rounded-full text-slate-200"
                  aria-label={copy.sidebarRail}
                >
                  <MenuIcon />
                </button>
              </div>
              {sidebar}
            </aside>
          </div>
        ) : null}

        {!presentationMode ? (
          <aside
            className={[
              'panel-fade fixed bottom-6 left-6 top-6 z-20 hidden min-h-0 flex-col overflow-hidden rounded-[1.8rem] bg-[linear-gradient(180deg,rgba(26,26,26,0.34),rgba(10,10,10,0.48))] px-3 py-4 text-slate-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_28px_80px_-56px_rgba(0,0,0,0.7)] backdrop-blur-[16px] xl:flex',
              sidebarCompact ? 'w-[78px]' : 'w-[282px]',
            ].join(' ')}
          >
            <div className="mb-4 flex items-center justify-between gap-2">
              {!sidebarCompact ? (
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-500">
                    {copy.navLabel}
                  </p>
                  <p className="mt-2 text-[1rem] font-semibold text-white/90">{copy.railLabel}</p>
                </div>
              ) : (
                <div />
              )}
              <button
                type="button"
                onClick={onToggleSidebarCompact}
                className="glass-button flex h-11 w-11 items-center justify-center rounded-full text-slate-200"
                aria-label={sidebarCompact ? copy.sidebarOpen : copy.sidebarRail}
              >
                <MenuIcon />
              </button>
            </div>
            {sidebar}
          </aside>
        ) : null}

        <div
          className={[
            'mx-auto flex min-h-[calc(100vh-1.5rem)] min-w-0 flex-col',
            presentationMode
                ? 'max-w-[1480px]'
                : sidebarCompact
                ? 'max-w-[1680px] xl:ml-[104px] xl:max-w-none'
                : 'max-w-[1680px] xl:ml-[320px] xl:max-w-none',
          ].join(' ')}
        >
          <div className="panel-fade relative flex min-w-0 flex-1 flex-col overflow-hidden rounded-[1.6rem] bg-[linear-gradient(180deg,rgba(18,18,18,0.34),rgba(10,10,10,0.5))] shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_36px_110px_-72px_rgba(0,0,0,0.78)] backdrop-blur-[18px] sm:rounded-[2rem]">
            <header className="relative px-1 pb-4 pt-1 sm:px-2 sm:pb-5">
              <div className="relative flex min-h-[84px] flex-wrap items-center justify-between gap-4 rounded-[1.4rem] bg-[linear-gradient(180deg,rgba(30,30,30,0.28),rgba(16,16,16,0.44))] px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-[18px] sm:min-h-[82px] sm:flex-nowrap sm:px-7 sm:py-0">
                <div className="pointer-events-none absolute inset-x-4 bottom-1.5 h-[3px] rounded-full bg-white/8 sm:inset-x-6">
                  <div
                    className="absolute inset-y-0 left-0 rounded-full bg-[linear-gradient(90deg,rgba(29,185,84,0.98),rgba(29,185,84,0.72))] shadow-[0_0_20px_rgba(29,185,84,0.34)] transition-all duration-500 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                  <span
                    className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1DB954] shadow-[0_0_0_4px_rgba(29,185,84,0.14),0_0_24px_rgba(29,185,84,0.55)] transition-all duration-500 ease-out"
                    style={{ left: `${Math.max(progress, 1)}%` }}
                  />
                </div>

                <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-5">
                  {presentationMode ? null : (
                    <button
                      type="button"
                      onClick={onToggleSidebarCompact}
                      className="glass-button flex h-10 w-10 items-center justify-center rounded-full text-slate-200 xl:hidden"
                      aria-label={sidebarCompact ? copy.sidebarOpen : copy.sidebarRail}
                    >
                      <MenuIcon />
                    </button>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-semibold uppercase tracking-[0.22em] text-white/92 sm:text-[13px] sm:tracking-[0.28em]">
                      BLOCKCHAIN + DPP TEACHING SYSTEM
                    </p>
                    <p className="mt-2 truncate pr-2 text-[12px] font-medium tracking-[0.03em] text-[#B8B8BE] sm:text-[14px]">
                      {progressLabel}
                    </p>
                  </div>
                </div>

                <div className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block">
                  <p className="text-[14px] font-semibold tracking-[0.28em] text-white/82">{chapterCounter}</p>
                </div>

                <div className="ml-auto flex shrink-0 items-center gap-2">
                  <IconButton active={showNotes} label={showNotes ? copy.notesOn : copy.notesOff} onClick={onToggleNotes}>
                    <InfoIcon />
                  </IconButton>
                  <IconButton active={drawingEnabled} label={drawingEnabled ? copy.inkOn : copy.inkOff} onClick={onToggleDrawing}>
                    <PencilIcon />
                  </IconButton>
                  <IconButton
                    active={presentationMode}
                    label={presentationMode ? copy.presentationOn : copy.presentationOff}
                    onClick={onTogglePresentationMode}
                  >
                    <FullscreenIcon />
                  </IconButton>
                  <IconButton label={copy.localeButton} onClick={onToggleLocale}>
                    <LocaleIcon />
                  </IconButton>
                </div>
              </div>
            </header>

            <main
              className={[
                'relative flex-1',
                presentationMode
                  ? 'px-2 py-2 sm:px-4 sm:py-4'
                  : 'px-1.5 py-2 sm:px-4 sm:py-4 lg:px-5 lg:py-5',
              ].join(' ')}
            >
              <div className="relative z-0 h-full">{children}</div>
              <PresentationInkLayer
                enabled={drawingEnabled}
                tool={drawingTool}
                color={drawingTool === 'highlighter' ? '#fde047' : drawingColor}
                resetKey={drawingResetKey}
              />

              {drawingEnabled ? (
                <div className="pointer-events-auto absolute right-4 top-4 z-30 w-[min(24rem,calc(100%-2rem))] rounded-[1.3rem] border border-white/8 bg-[linear-gradient(180deg,rgba(28,28,28,0.94),rgba(16,16,16,0.98))] p-4 shadow-[0_24px_80px_rgba(2,6,23,0.36)] backdrop-blur-xl">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.3em] text-slate-400">
                    {copy.inkLabel}
                  </p>

                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {([
                      ['pen', copy.pen],
                      ['highlighter', copy.highlighter],
                      ['eraser', copy.eraser],
                    ] as const).map(([toolId, label]) => (
                      <button
                        key={toolId}
                        type="button"
                        onClick={() => onSelectDrawingTool(toolId)}
                        className={[
                          'glass-button rounded-[1.1rem] px-3 py-3.5 text-[0.98rem] font-semibold',
                          drawingTool === toolId
                            ? 'border-[#1DB954]/30 bg-[#1DB954]/14 text-white shadow-[0_14px_30px_rgba(29,185,84,0.18)]'
                            : 'text-slate-200',
                        ].join(' ')}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  {drawingTool === 'pen' ? (
                    <div className="mt-4">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-500">
                        {copy.colorLabel}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {penColors.map((color) => (
                          <button
                            key={color}
                            type="button"
                            aria-label={`${copy.colorLabel} ${color}`}
                            onClick={() => onSelectDrawingColor(color)}
                            className={[
                              'h-9 w-9 rounded-full border transition duration-200',
                              drawingColor === color
                                ? 'scale-110 border-white/70 shadow-[0_0_0_4px_rgba(255,255,255,0.08)]'
                                : 'border-white/18 hover:scale-105 hover:border-white/40',
                            ].join(' ')}
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </main>
          </div>
        </div>
      </div>
    </div>
  )
}

function IconButton({
  children,
  onClick,
  label,
  active = false,
}: {
  children: ReactNode
  onClick: () => void
  label: string
  active?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={[
        'glass-button flex h-11 w-11 items-center justify-center rounded-full text-slate-100',
        active ? 'border-[#1DB954]/28 bg-[#1DB954]/14 text-[#c8ffd9]' : '',
      ].join(' ')}
    >
      {children}
    </button>
  )
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="h-4.5 w-4.5 stroke-current" strokeWidth="1.8">
      <path d="M4 6h12M4 10h12M4 14h12" strokeLinecap="round" />
    </svg>
  )
}

function InfoIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="h-4.5 w-4.5 stroke-current" strokeWidth="1.8">
      <circle cx="10" cy="10" r="6.5" />
      <path d="M10 8.1h.01M9.35 10.2H10v3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function FullscreenIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="h-4.5 w-4.5 stroke-current" strokeWidth="1.8">
      <path d="M7 4.5H4.5V7M13 4.5h2.5V7M15.5 13v2.5H13M4.5 13v2.5H7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function LocaleIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="h-4.5 w-4.5 stroke-current" strokeWidth="1.8">
      <path d="M4.5 14.5 10 5.5l5.5 9M6.3 11.5h7.4M9.8 4.8h.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function PencilIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="h-4.5 w-4.5 stroke-current" strokeWidth="1.8">
      <path d="m4.8 14.7-.6 2.5 2.5-.6 8-8-1.9-1.9-8 8ZM11.7 5.8l1.9 1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
