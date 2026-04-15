import { useEffect, useLayoutEffect, useRef } from 'react'
import type { DrawingTool } from '../types'

interface StrokePoint {
  x: number
  y: number
}

interface Stroke {
  tool: DrawingTool
  color: string
  points: StrokePoint[]
}

interface PresentationInkLayerProps {
  enabled: boolean
  tool: DrawingTool
  color: string
  resetKey: string
}

const strokeStyles: Record<DrawingTool, { size: number; alpha: number; composite: GlobalCompositeOperation }> =
  {
    pen: { size: 4, alpha: 0.95, composite: 'source-over' },
    highlighter: { size: 18, alpha: 0.24, composite: 'source-over' },
    eraser: { size: 26, alpha: 1, composite: 'source-over' },
  }

export function PresentationInkLayer({
  enabled,
  tool,
  color,
  resetKey,
}: PresentationInkLayerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const strokesRef = useRef<Stroke[]>([])
  const activeStrokeRef = useRef<Stroke | null>(null)
  const lastSizeRef = useRef({ width: 0, height: 0, dpr: 1 })

  function redrawCanvas() {
    const canvas = canvasRef.current
    if (!canvas) {
      return
    }

    const context = canvas.getContext('2d')
    if (!context) {
      return
    }

    const { width, height, dpr } = lastSizeRef.current
    context.setTransform(1, 0, 0, 1, 0, 0)
    context.clearRect(0, 0, width * dpr, height * dpr)
    context.setTransform(dpr, 0, 0, dpr, 0, 0)

    for (const stroke of strokesRef.current) {
      drawStroke(context, stroke)
    }
  }

  function removeLastStroke() {
    if (strokesRef.current.length === 0) {
      return
    }

    strokesRef.current = strokesRef.current.slice(0, -1)
    redrawCanvas()
  }

  useLayoutEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) {
      return
    }

    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect()
      const width = Math.max(Math.floor(rect.width), 1)
      const height = Math.max(Math.floor(rect.height), 1)
      const dpr = window.devicePixelRatio || 1

      lastSizeRef.current = { width, height, dpr }
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`

      const context = canvas.getContext('2d')
      if (!context) {
        return
      }

      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      context.lineCap = 'round'
      context.lineJoin = 'round'
      redrawCanvas()
    }

    const observer = new ResizeObserver(() => resizeCanvas())
    observer.observe(container)
    resizeCanvas()

    return () => {
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    strokesRef.current = []
    activeStrokeRef.current = null
    redrawCanvas()
  }, [resetKey])

  const getPoint = (event: React.PointerEvent<HTMLCanvasElement>): StrokePoint => {
    const rect = event.currentTarget.getBoundingClientRect()
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    }
  }

  const handlePointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!enabled) {
      return
    }

    event.preventDefault()

    if (tool === 'eraser') {
      removeLastStroke()
      return
    }

    const point = getPoint(event)
    const stroke: Stroke = { tool, color, points: [point] }

    activeStrokeRef.current = stroke
    strokesRef.current.push(stroke)
    event.currentTarget.setPointerCapture(event.pointerId)

    redrawCanvas()
  }

  const handlePointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!enabled) {
      return
    }

    if (!activeStrokeRef.current) {
      return
    }

    const stroke = activeStrokeRef.current
    stroke.points.push(getPoint(event))
    redrawCanvas()
  }

  const handlePointerUp = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!activeStrokeRef.current) {
      return
    }

    const stroke = activeStrokeRef.current
    if (stroke.points.length === 1) {
      stroke.points.push({ ...stroke.points[0] })
    }

    activeStrokeRef.current = null
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    redrawCanvas()
  }

  return (
    <div
      ref={containerRef}
      className={[
        'pointer-events-none absolute inset-0 z-20 rounded-[inherit]',
        enabled ? 'pointer-events-auto cursor-crosshair' : '',
      ].join(' ')}
    >
      <canvas
        ref={canvasRef}
        className="h-full w-full rounded-[inherit]"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onPointerCancel={handlePointerUp}
      />
    </div>
  )
}

function drawStroke(context: CanvasRenderingContext2D, stroke: Stroke) {
  const style = strokeStyles[stroke.tool]

  context.save()
  context.globalCompositeOperation = style.composite
  context.strokeStyle = withAlpha(stroke.color, style.alpha)
  context.lineWidth = style.size
  context.beginPath()

  const [firstPoint, ...remainingPoints] = stroke.points
  context.moveTo(firstPoint.x, firstPoint.y)

  for (const point of remainingPoints) {
    context.lineTo(point.x, point.y)
  }

  if (stroke.points.length === 1) {
    context.lineTo(firstPoint.x + 0.01, firstPoint.y + 0.01)
  }

  context.stroke()
  context.restore()
}

function withAlpha(hexColor: string, alpha: number) {
  if (!hexColor.startsWith('#') || (hexColor.length !== 7 && hexColor.length !== 4)) {
    return hexColor
  }

  const normalized =
    hexColor.length === 4
      ? `#${hexColor[1]}${hexColor[1]}${hexColor[2]}${hexColor[2]}${hexColor[3]}${hexColor[3]}`
      : hexColor

  const r = Number.parseInt(normalized.slice(1, 3), 16)
  const g = Number.parseInt(normalized.slice(3, 5), 16)
  const b = Number.parseInt(normalized.slice(5, 7), 16)

  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}
