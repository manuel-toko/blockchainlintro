import { useEffect, useMemo, useRef, useState } from 'react'

interface ParticleSettings {
  count: number
  speed: number
  size: number
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  angle: number
  energy: number
  alpha: number
  twinkle: number
  baseRadius: number
}

const DEFAULT_SETTINGS: ParticleSettings = {
  count: 150,
  speed: 2,
  size: 3,
}

const MIN_COUNT = 50
const MAX_COUNT = 500
const MIN_SPEED = 1
const MAX_SPEED = 10
const MIN_SIZE = 1
const MAX_SIZE = 10
const REPEL_RADIUS = 150
const EDGE_MARGIN = 34

export function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const particlesRef = useRef<Particle[]>([])
  const settingsRef = useRef<ParticleSettings>(DEFAULT_SETTINGS)
  const mouseRef = useRef({ x: 0, y: 0, active: false, lastMoveAt: 0 })
  const rafRef = useRef(0)
  const timeRef = useRef(0)
  const [settings, setSettings] = useState(DEFAULT_SETTINGS)
  const [controlsOpen, setControlsOpen] = useState(false)

  useEffect(() => {
    settingsRef.current = settings
  }, [settings])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) {
      return
    }

    const context = canvas.getContext('2d')
    if (!context) {
      return
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0

    const setCanvasSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const syncParticlePool = (targetCount: number) => {
      const current = particlesRef.current
      if (current.length < targetCount) {
        particlesRef.current = current.concat(
          Array.from({ length: targetCount - current.length }, () =>
            createParticle(width, height, settingsRef.current),
          ),
        )
      } else if (current.length > targetCount) {
        particlesRef.current = current.slice(0, targetCount)
      }
    }

    const refreshPool = () => {
      setCanvasSize()
      particlesRef.current = Array.from({ length: settingsRef.current.count }, () =>
        createParticle(width, height, settingsRef.current),
      )
    }

    const drawParticle = (particle: Particle, time: number) => {
      const flicker = 0.74 + Math.sin(time * 0.001 + particle.twinkle) * 0.16
      const coreRadius = particle.baseRadius
      const glowRadius = coreRadius * 4.6
      const gradient = context.createRadialGradient(
        particle.x,
        particle.y,
        0,
        particle.x,
        particle.y,
        glowRadius,
      )

      gradient.addColorStop(0, `rgba(255,255,255,${particle.alpha * 1.15 * flicker})`)
      gradient.addColorStop(0.28, `rgba(247,250,255,${particle.alpha * 0.58 * flicker})`)
      gradient.addColorStop(0.68, `rgba(236,242,255,${particle.alpha * 0.18 * flicker})`)
      gradient.addColorStop(1, 'rgba(236,242,255,0)')

      context.beginPath()
      context.fillStyle = gradient
      context.arc(particle.x, particle.y, glowRadius, 0, Math.PI * 2)
      context.fill()

      context.beginPath()
      context.fillStyle = `rgba(255,255,255,${Math.min(1, particle.alpha * 1.2)})`
      context.arc(particle.x, particle.y, coreRadius, 0, Math.PI * 2)
      context.fill()
    }

    const updateParticle = (particle: Particle, deltaMultiplier: number, now: number) => {
      const currentSettings = settingsRef.current
      const baseSpeed = getSpeedMagnitude(currentSettings.speed) * particle.energy
      const targetVx = Math.cos(particle.angle) * baseSpeed
      const targetVy = Math.sin(particle.angle) * baseSpeed
      const restore = 0.028 * deltaMultiplier

      particle.vx += (targetVx - particle.vx) * restore
      particle.vy += (targetVy - particle.vy) * restore
      particle.baseRadius += (getParticleRadius(currentSettings.size, particle.energy) - particle.baseRadius) * 0.08

      const mouse = mouseRef.current
      if (mouse.active && now - mouse.lastMoveAt < 240) {
        const dx = particle.x - mouse.x
        const dy = particle.y - mouse.y
        const distance = Math.hypot(dx, dy)

        if (distance < REPEL_RADIUS && distance > 0.01) {
          const repelStrength = (1 - distance / REPEL_RADIUS) * (0.8 + currentSettings.speed * 0.12)
          particle.vx += (dx / distance) * repelStrength * deltaMultiplier
          particle.vy += (dy / distance) * repelStrength * deltaMultiplier
        }
      }

      particle.x += particle.vx * deltaMultiplier
      particle.y += particle.vy * deltaMultiplier

      if (particle.x < -EDGE_MARGIN) {
        particle.x = width + EDGE_MARGIN
      } else if (particle.x > width + EDGE_MARGIN) {
        particle.x = -EDGE_MARGIN
      }

      if (particle.y < -EDGE_MARGIN) {
        particle.y = height + EDGE_MARGIN
      } else if (particle.y > height + EDGE_MARGIN) {
        particle.y = -EDGE_MARGIN
      }
    }

    const render = (now: number) => {
      const delta = Math.min((now - timeRef.current) / 16.6667 || 1, 2.4)
      timeRef.current = now

      syncParticlePool(settingsRef.current.count)

      context.clearRect(0, 0, width, height)
      context.fillStyle = '#000000'
      context.fillRect(0, 0, width, height)

      for (const particle of particlesRef.current) {
        if (!reducedMotion) {
          updateParticle(particle, delta, now)
        }
        drawParticle(particle, now)
      }

      if (!reducedMotion) {
        rafRef.current = window.requestAnimationFrame(render)
      }
    }

    const handleResize = () => {
      refreshPool()
      if (reducedMotion) {
        render(performance.now())
      }
    }

    const handlePointerMove = (event: PointerEvent) => {
      mouseRef.current = {
        x: event.clientX,
        y: event.clientY,
        active: true,
        lastMoveAt: performance.now(),
      }
    }

    const handlePointerLeave = () => {
      mouseRef.current.active = false
    }

    refreshPool()
    render(performance.now())

    window.addEventListener('resize', handleResize)
    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerleave', handlePointerLeave)

    return () => {
      window.cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [])

  const panelValues = useMemo(
    () => [
      {
        key: 'count',
        label: 'Particle Count',
        min: MIN_COUNT,
        max: MAX_COUNT,
        value: settings.count,
      },
      {
        key: 'speed',
        label: 'Speed',
        min: MIN_SPEED,
        max: MAX_SPEED,
        value: settings.speed,
      },
      {
        key: 'size',
        label: 'Size',
        min: MIN_SIZE,
        max: MAX_SIZE,
        value: settings.size,
      },
    ],
    [settings],
  )

  return (
    <>
      <canvas ref={canvasRef} aria-hidden="true" className="fixed inset-0 z-0" />

      <div className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.015),transparent_44%),linear-gradient(180deg,rgba(0,0,0,0.04),rgba(0,0,0,0.22))]" />

      <div className="pointer-events-auto fixed bottom-5 right-5 z-[40] flex flex-col items-end gap-3">
        {controlsOpen ? (
          <div className="w-[min(18rem,calc(100vw-2rem))] rounded-[1.45rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.025))] px-4 py-4 shadow-[0_28px_80px_-42px_rgba(0,0,0,0.96),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-[20px]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-white/84">
                  Particle Field
                </p>
                <p className="mt-2 text-sm leading-6 text-[#A1A1A6]">
                  Interactive background layer
                </p>
              </div>
              <button
                type="button"
                onClick={() => setControlsOpen(false)}
                className="glass-button flex h-9 w-9 items-center justify-center rounded-full text-slate-100"
                aria-label="Collapse particle controls"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              {panelValues.map((item) => (
                <label key={item.key} className="block">
                  <div className="flex items-center justify-between gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/78">
                    <span>{item.label}</span>
                    <span className="rounded-full border border-white/10 px-2 py-1 text-[10px] tracking-[0.18em] text-white/64">
                      {item.value}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={item.min}
                    max={item.max}
                    value={item.value}
                    onChange={(event) =>
                      setSettings((current) => ({
                        ...current,
                        [item.key]: Number(event.target.value),
                      }))
                    }
                    className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-cyan-300"
                  />
                </label>
              ))}
            </div>
          </div>
        ) : null}

        <button
          type="button"
          onClick={() => setControlsOpen((current) => !current)}
          className="glass-button flex items-center gap-3 rounded-full px-4 py-3 text-sm font-semibold text-slate-100 shadow-[0_24px_64px_-28px_rgba(0,0,0,0.82)]"
          aria-expanded={controlsOpen}
          aria-label={controlsOpen ? 'Hide particle controls' : 'Show particle controls'}
        >
          <SparkleIcon />
          <span className="hidden sm:inline">{controlsOpen ? 'Hide particles' : 'Particles'}</span>
        </button>
      </div>
    </>
  )
}

function createParticle(width: number, height: number, settings: ParticleSettings): Particle {
  const angle = Math.random() * Math.PI * 2
  const energy = Math.random() * 0.85 + 0.45
  const speedMagnitude = getSpeedMagnitude(settings.speed) * energy

  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: Math.cos(angle) * speedMagnitude,
    vy: Math.sin(angle) * speedMagnitude,
    angle,
    energy,
    alpha: Math.random() * 0.48 + 0.22,
    twinkle: Math.random() * Math.PI * 2,
    baseRadius: getParticleRadius(settings.size, energy),
  }
}

function getSpeedMagnitude(speed: number) {
  return 0.12 + speed * 0.11
}

function getParticleRadius(size: number, energy: number) {
  return Math.max(0.8, size * 0.42 + energy * 0.9)
}

function SparkleIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="h-4.5 w-4.5 stroke-current" strokeWidth="1.8">
      <path d="M10 3.5v3M10 13.5v3M3.5 10h3M13.5 10h3M5.6 5.6l2.1 2.1M12.3 12.3l2.1 2.1M14.4 5.6l-2.1 2.1M7.7 12.3l-2.1 2.1" strokeLinecap="round" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 stroke-current" strokeWidth="1.8">
      <path d="M6 6l8 8M14 6l-8 8" strokeLinecap="round" />
    </svg>
  )
}
