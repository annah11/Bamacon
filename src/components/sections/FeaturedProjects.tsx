import { useRef, useState } from 'react'
import { ButtonLink } from '@/components/ui/Button'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { projectPath } from '@/data/navigation'
import { projects } from '@/data/projects'
import { gsap, useGSAP } from '@/lib/gsap'

const STEP = 360 / projects.length
const REDUCE_MOTION = '(prefers-reduced-motion: reduce)'

export function FeaturedProjects() {
  const rootRef = useRef<HTMLElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const spin = useRef({ y: 0 })
  const hold = useRef(false)
  const renderRef = useRef<() => void>(() => {})
  const [active, setActive] = useState(0)
  const activeProject = projects[active]

  useGSAP(
    () => {
      const root = rootRef.current
      const ring = ringRef.current
      if (!root || !ring) return

      const cards = gsap.utils.toArray<HTMLElement>('[data-orbit-card]', ring)
      const reduced = window.matchMedia(REDUCE_MOTION).matches
      let playing = !reduced
      let dragging = false
      let frame = 0

      const render = () => {
        ring.style.transform = `rotateY(${spin.current.y}deg)`
        let nearest = 0
        let nearestDistance = 360
        cards.forEach((card, index) => {
          let delta = spin.current.y + index * STEP
          delta = ((delta % 360) + 360) % 360
          if (delta > 180) delta -= 360
          const distance = Math.abs(delta)
          card.style.opacity = String(gsap.utils.clamp(0.28, 1, 1 - distance / 160))
          card.style.filter = distance < 28 ? 'none' : 'brightness(0.62)'
          if (distance < nearestDistance) {
            nearest = index
            nearestDistance = distance
          }
        })
        setActive((current) => (current === nearest ? current : nearest))
      }
      renderRef.current = render

      const loop = () => {
        if (playing && !dragging && !hold.current) {
          spin.current.y -= 0.12
          render()
        }
        frame = window.requestAnimationFrame(loop)
      }
      render()
      frame = window.requestAnimationFrame(loop)

      const stage = ring.parentElement
      if (!stage) return () => window.cancelAnimationFrame(frame)

      const onPointerDown = (event: PointerEvent) => {
        if (event.button !== 0) return
        const startX = event.clientX
        const startY = event.clientY
        const startSpin = spin.current.y
        let moved = false

        const onMove = (moveEvent: PointerEvent) => {
          const dx = moveEvent.clientX - startX
          const dy = moveEvent.clientY - startY
          if (!moved) {
            if (Math.hypot(dx, dy) < 8) return
            if (Math.abs(dy) > Math.abs(dx)) return
            moved = true
            dragging = true
          }
          spin.current.y = startSpin + dx * 0.45
          render()
        }

        const onUp = () => {
          window.removeEventListener('pointermove', onMove)
          window.removeEventListener('pointerup', onUp)
          if (!moved) {
            dragging = false
            return
          }
          const nearest = Math.round(spin.current.y / STEP) * STEP
          gsap.to(spin.current, {
            y: nearest,
            duration: 0.55,
            ease: 'power3.out',
            onUpdate: render,
            onComplete: () => {
              dragging = false
            },
          })
        }

        window.addEventListener('pointermove', onMove)
        window.addEventListener('pointerup', onUp)
      }

      stage.addEventListener('pointerdown', onPointerDown)
      return () => {
        window.cancelAnimationFrame(frame)
        stage.removeEventListener('pointerdown', onPointerDown)
      }
    },
    { scope: rootRef },
  )

  const turnTo = (index: number) => {
    const current = ((spin.current.y % 360) + 360) % 360
    let delta = -index * STEP - current
    delta = ((delta % 360) + 540) % 360 - 180
    hold.current = true
    gsap.to(spin.current, {
      y: spin.current.y + delta,
      duration: 0.7,
      ease: 'power3.out',
      onUpdate: () => renderRef.current(),
      onComplete: () => {
        hold.current = false
      },
    })
  }

  return (
    <section ref={rootRef} className="relative overflow-x-clip bg-ink text-ivory">
      <div className="container-luxe flex flex-col gap-6 pt-16 pb-2 sm:pt-20 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <SectionLabel index="02" className="text-ivory/70">
            Selected projects
          </SectionLabel>
          <h2 className="mt-4 max-w-3xl font-display text-[clamp(2.1rem,5vw,4.4rem)] leading-[0.95]">
            Addresses that define the city.
          </h2>
        </div>
        <p className="text-sm tracking-[0.16em] text-ivory/55 uppercase">Drag to explore</p>
      </div>

      <div
        className="orbit-stage relative mx-auto h-[24rem] w-full cursor-grab touch-pan-y active:cursor-grabbing sm:h-[30rem] lg:h-[36rem]"
        data-lenis-prevent-touch
      >
        <div className="pointer-events-none absolute inset-x-[18%] top-1/2 h-40 -translate-y-1/2 rounded-full bg-gold/20 blur-3xl" aria-hidden="true" />
        <div ref={ringRef} className="absolute top-1/2 left-1/2 size-0 [transform-style:preserve-3d]">
          {projects.map((project, index) => (
            <button
              key={project.slug}
              type="button"
              data-orbit-card
              aria-label={`${project.name}, ${project.district}`}
              onClick={() => turnTo(index)}
              className="absolute top-1/2 left-1/2 -mt-[6.75rem] -ml-[4.625rem] h-[13.5rem] w-[9.25rem] overflow-hidden rounded-2xl shadow-[0_18px_40px_rgb(0_0_0/0.35)] sm:-mt-[9rem] sm:-ml-[6.25rem] sm:h-[18rem] sm:w-[12.5rem] lg:-mt-[11rem] lg:-ml-[7.75rem] lg:h-[22rem] lg:w-[15.5rem]"
              style={{ transform: `rotateY(${index * STEP}deg) translateZ(var(--orbit-z))` }}
            >
              <img src={project.cover} alt="" className="size-full object-cover" />
              <span className="absolute top-3 right-3">
                <StatusBadge status={project.status} />
              </span>
            </button>
          ))}
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center px-4 sm:bottom-6">
          <div className="pointer-events-auto flex max-w-xl flex-col items-center gap-3 rounded-3xl bg-ink/75 px-5 py-4 text-center backdrop-blur-md sm:flex-row sm:gap-6 sm:px-6">
            <div>
              <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-ivory/60 uppercase">
                {activeProject.district} · Addis Ababa
              </p>
              <p className="mt-1 font-display text-3xl leading-none sm:text-4xl">{activeProject.name}</p>
            </div>
            <ButtonLink to={projectPath(activeProject.slug)}>View project</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
