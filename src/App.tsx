import { useEffect, useState } from 'react'
import { AppShell } from './components/AppShell'
import { ChapterNavigator } from './components/ChapterNavigator'
import { ChapterRenderer } from './components/ChapterRenderer'
import { chapters } from './data/chapters'
import type { DrawingTool, Locale } from './types'

function App() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [locale, setLocale] = useState<Locale>('en')
  const [presentationMode, setPresentationMode] = useState(false)
  const [showNotes, setShowNotes] = useState(false)
  const [sidebarCompact, setSidebarCompact] = useState(true)
  const [drawingEnabled, setDrawingEnabled] = useState(false)
  const [drawingTool, setDrawingTool] = useState<DrawingTool>('pen')
  const [drawingColor, setDrawingColor] = useState('#67e8f9')
  const totalChapters = chapters.length
  const totalSteps = Math.max(totalChapters - 1, 1)
  const activeChapter = chapters[activeIndex]

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (shouldIgnoreKeydown(event)) {
        return
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault()
        setActiveIndex((current) => Math.min(current + 1, totalChapters - 1))
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        setActiveIndex((current) => Math.max(current - 1, 0))
      }
    }

    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [totalChapters])

  return (
    <AppShell
      sidebar={
        <ChapterNavigator
          chapters={chapters}
          activeIndex={activeIndex}
          onSelect={setActiveIndex}
          locale={locale}
          compact={sidebarCompact}
        />
      }
        chapterCounter={`${activeIndex} / ${totalSteps}`}
        presentationMode={presentationMode}
        progress={(activeIndex / totalSteps) * 100}
      progressLabel={locale === 'ja' ? activeChapter.titleJa ?? activeChapter.title : activeChapter.title}
      sidebarCompact={sidebarCompact}
      showNotes={showNotes}
      locale={locale}
      drawingEnabled={drawingEnabled}
      drawingTool={drawingTool}
      drawingColor={drawingColor}
      onToggleLocale={() => setLocale((current) => (current === 'en' ? 'ja' : 'en'))}
      onToggleDrawing={() => setDrawingEnabled((current) => !current)}
      onSelectDrawingTool={setDrawingTool}
      onSelectDrawingColor={setDrawingColor}
      onTogglePresentationMode={() => setPresentationMode((current) => !current)}
      onToggleNotes={() => setShowNotes((current) => !current)}
      onToggleSidebarCompact={() => setSidebarCompact((current) => !current)}
      drawingResetKey={activeChapter.id}
    >
      <ChapterRenderer
        chapter={activeChapter}
        hasPrevious={activeIndex > 0}
        hasNext={activeIndex < totalChapters - 1}
        presentationMode={presentationMode}
        showNotes={showNotes}
        locale={locale}
        onPrevious={() => setActiveIndex((current) => Math.max(current - 1, 0))}
        onNext={() => setActiveIndex((current) => Math.min(current + 1, totalChapters - 1))}
      />
    </AppShell>
  )
}

export default App

function shouldIgnoreKeydown(event: KeyboardEvent) {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) {
    return true
  }

  const target = event.target
  if (!(target instanceof HTMLElement)) {
    return false
  }

  const tagName = target.tagName
  return (
    tagName === 'INPUT' ||
    tagName === 'TEXTAREA' ||
    tagName === 'SELECT' ||
    target.isContentEditable
  )
}
