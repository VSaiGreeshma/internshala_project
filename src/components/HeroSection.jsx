import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { value: '72%', label: 'Activation uplift' },
  { value: '44%', label: 'Faster first response' },
  { value: '31%', label: 'Drop in missed chats' },
  { value: '63%', label: 'Higher return sessions' },
]

function HeroSection() {
  const wrapperRef = useRef(null)
  const titleRef = useRef(null)
  const cardRefs = useRef([])
  const visualRef = useRef(null)
  const laneRef = useRef(null)
  const glowRef = useRef(null)

  useEffect(() => {
    const wrapper = wrapperRef.current
    const title = titleRef.current
    const cards = cardRefs.current.filter(Boolean)
    const visual = visualRef.current
    const lane = laneRef.current
    const glow = glowRef.current

    const smoothState = {
      target: 0,
      current: 0,
    }
    let frameId = null

    const ctx = gsap.context(() => {
      const letters = title.querySelectorAll('span')

      gsap.set(letters, { autoAlpha: 0, y: 18 })
      gsap.set(cards, { autoAlpha: 0, y: 16 })
      gsap.set(visual, { xPercent: -36, rotate: -5, scale: 0.96, force3D: true })
      gsap.set(glow, { scale: 0.86, autoAlpha: 0.34, force3D: true })
      gsap.set(lane, { scaleX: 0.95, transformOrigin: '50% 50%' })

      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .to(letters, { autoAlpha: 1, y: 0, stagger: 0.028, duration: 0.52 })
        .to(cards, { autoAlpha: 1, y: 0, stagger: 0.11, duration: 0.42 }, '-=0.2')

      ScrollTrigger.create({
        trigger: wrapper,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          smoothState.target = self.progress
        },
      })

      const tick = () => {
        smoothState.current += (smoothState.target - smoothState.current) * 0.1

        const progress = smoothState.current
        const easedProgress = gsap.parseEase('power2.out')(progress)
        const xMove = gsap.utils.interpolate(-28, 20, easedProgress)
        const yMove = gsap.utils.interpolate(16, -24, easedProgress)
        const rotate = gsap.utils.interpolate(-5, 5, easedProgress)
        const scale = gsap.utils.interpolate(0.95, 1.03, easedProgress)

        gsap.set(visual, {
          xPercent: xMove,
          y: yMove,
          rotate,
          scale,
          transformOrigin: '50% 50%',
          force3D: true,
        })

        gsap.set(glow, {
          xPercent: -xMove * 0.45,
          y: yMove * 0.32,
          scale: gsap.utils.interpolate(0.82, 1.28, easedProgress),
          autoAlpha: gsap.utils.interpolate(0.35, 0.82, easedProgress),
          force3D: true,
        })

        gsap.set(lane, {
          scaleX: gsap.utils.interpolate(0.95, 1.02, easedProgress),
          force3D: true,
        })

        frameId = requestAnimationFrame(tick)
      }

      tick()

      return () => {
        if (frameId) {
          cancelAnimationFrame(frameId)
        }
      }
    }, wrapper)

    return () => ctx.revert()
  }, [])

  const headline = 'WELCOME ITZFIZZ'.split('')

  return (
    <section
      ref={wrapperRef}
      className="relative h-[220vh] bg-[radial-gradient(circle_at_70%_40%,rgba(167,139,250,0.26),transparent_34%),linear-gradient(135deg,#090c2a_0%,#120b35_45%,#0b1f49_100%)]"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(99,102,241,0.10)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.10)_1px,transparent_1px)] bg-[size:64px_64px]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_22%_14%,rgba(255,255,255,0.08),transparent_34%),radial-gradient(circle_at_82%_60%,rgba(59,130,246,0.24),transparent_38%)]" />

        <div className="relative z-10 mx-auto grid h-full w-full max-w-7xl gap-10 px-6 py-14 md:grid-cols-[1.05fr_1fr] md:items-center md:px-10">
          <div>
            <h1
              ref={titleRef}
              className="text-4xl font-black tracking-[0.24em] text-white drop-shadow-[0_0_18px_rgba(125,211,252,0.45)] sm:text-5xl sm:tracking-[0.28em] md:text-6xl md:tracking-[0.34em]"
            >
              {headline.map((char, index) => (
                <span key={`${char}-${index}`} className="inline-block">
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </h1>

            <div className="mt-12 grid max-w-2xl gap-4 sm:grid-cols-2">
              {stats.map((item, index) => (
                <article
                  key={item.label}
                  ref={(element) => {
                    cardRefs.current[index] = element
                  }}
                  className="rounded-2xl border border-white/25 bg-gradient-to-br from-white/20 to-white/10 px-5 py-4 text-cyan-100 shadow-[0_8px_22px_rgba(0,0,0,0.28)] backdrop-blur-xl"
                >
                  <p className="text-5xl font-black leading-none">{item.value}</p>
                  <p className="mt-2 text-base leading-snug text-slate-200/95">{item.label}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="relative h-[22rem] sm:h-[25rem] md:h-[28rem]">
            <div
              ref={glowRef}
              className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-300/30 blur-[80px]"
            />

            <div
              ref={laneRef}
              className="absolute inset-x-0 top-1/2 h-52 -translate-y-1/2 overflow-hidden rounded-[2.5rem] border border-cyan-200/20 bg-gradient-to-r from-slate-900/80 via-blue-900/70 to-indigo-900/75"
            />

            <div
              ref={visualRef}
              className="absolute left-1/2 top-1/2 z-20 h-40 w-[18rem] -translate-y-1/2 rounded-[4rem] bg-gradient-to-b from-yellow-200 via-orange-400 to-orange-600 shadow-[0_24px_44px_rgba(0,0,0,0.38)] sm:h-48 sm:w-[22rem] md:h-52 md:w-[25rem]"
            >
              <div className="absolute inset-x-5 bottom-[13%] top-[13%] rounded-[3.6rem] bg-[#231942]" />
              <div className="absolute inset-x-12 bottom-[27%] top-[27%] rounded-[2.4rem] bg-slate-500/55" />
              <div className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-[#312e81]" />
              <div className="absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-[#312e81]" />
              <div className="absolute left-8 top-3 h-2.5 w-10 rounded-full bg-white/45" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
