import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowCounterClockwise,
  ArrowUpRight,
  FastForward,
} from '@phosphor-icons/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cn } from '../../lib/utils'

gsap.registerPlugin(ScrollTrigger)

interface HeroOpeningAnimationProps {
  onStartProject: () => void
}

type SceneId = 0 | 1 | 2 | 3

const SCENES: { id: SceneId; code: string; label: string; seekTime: number }[] = [
  { id: 0, code: '01', label: 'IDEAS', seekTime: 0.2 },
  { id: 1, code: '02', label: 'DESIGN', seekTime: 2.7 },
  { id: 2, code: '03', label: 'DEVELOP', seekTime: 5.2 },
  { id: 3, code: '04', label: 'REALITY', seekTime: 12.0 },
]

/**
 * 12-Second Continuous-Form Hero Opening Animation:
 * An Idea Takes Form: IDEAS (0–2.5s) -> DESIGN (2.5–5s) -> DEVELOP (5–8s) -> REALITY (8–12s).
 * Updates progress bar via DOM ref to avoid per-frame React re-renders.
 */
export function HeroOpeningAnimation({
  onStartProject,
}: HeroOpeningAnimationProps) {
  const rootRef = useRef<HTMLElement>(null)
  const tlRef = useRef<gsap.core.Timeline | null>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const lastSceneRef = useRef<SceneId>(0)

  const [prefersReduced] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const [activeScene, setActiveScene] = useState<SceneId>(prefersReduced ? 3 : 0)

  const syncProgressUI = useCallback((p: number, t: number) => {
    if (progressBarRef.current) {
      progressBarRef.current.style.width = `${Math.round(p * 100)}%`
    }
    const nextScene: SceneId =
      t < 2.5 ? 0 : t < 5.0 ? 1 : t < 8.0 ? 2 : 3
    if (lastSceneRef.current !== nextScene) {
      lastSceneRef.current = nextScene
      setActiveScene(nextScene)
    }
  }, [])

  const buildAndPlayTimeline = useCallback(
    (forcePlay = false) => {
      if (!rootRef.current) return
      tlRef.current?.kill()

      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          paused: prefersReduced && !forcePlay,
          defaults: { ease: 'power3.out' },
          onUpdate: () => {
            syncProgressUI(tl.progress(), tl.time())
          },
        })

        gsap.set('.sds-h-s1, .sds-h-s2, .sds-h-s3, .sds-h-s4', { autoAlpha: 0 })

        // ==========================================================
        // SCENE 01 — IDEAS (0.0s -> 2.5s)
        // ==========================================================
        tl.set('.sds-h-s1', { autoAlpha: 1 }, 0)
          .fromTo(
            '.sds-h-core',
            { scale: 0.45, opacity: 0, rotate: -18 },
            { scale: 1, opacity: 1, rotate: 0, duration: 1.1, ease: 'power3.out' },
            0.1
          )
          .fromTo(
            '.sds-h-orbit',
            { strokeDashoffset: 540, opacity: 0 },
            { strokeDashoffset: 0, opacity: 0.75, duration: 1.4, ease: 'power2.out' },
            0.25
          )
          .fromTo(
            '.sds-h-s1-title',
            { y: 28, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.85 },
            0.4
          )
          .to(
            '.sds-h-s1-title',
            { y: -18, opacity: 0, duration: 0.45, ease: 'power2.in' },
            2.05
          )
          .set('.sds-h-s1', { autoAlpha: 0 }, 2.5)

        // ==========================================================
        // SCENE 02 — DESIGN (2.5s -> 5.0s)
        // ==========================================================
        tl.set('.sds-h-s2', { autoAlpha: 1 }, 2.48)
          .fromTo(
            '.sds-h-s2-title',
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.65 },
            2.55
          )
          .fromTo(
            '.sds-h-plane',
            { scale: 0.88, opacity: 0, y: 20 },
            { scale: 1, opacity: 1, y: 0, duration: 0.7, stagger: 0.12 },
            2.65
          )
          .to(
            '.sds-h-s2-title, .sds-h-plane',
            { y: -14, opacity: 0, duration: 0.42, stagger: 0.05 },
            4.55
          )
          .set('.sds-h-s2', { autoAlpha: 0 }, 5.0)

        // ==========================================================
        // SCENE 03 — DEVELOP (5.0s -> 8.0s)
        // ==========================================================
        tl.set('.sds-h-s3', { autoAlpha: 1 }, 4.98)
          .fromTo(
            '.sds-h-s3-title',
            { y: 22, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6 },
            5.05
          )
          .fromTo(
            '.sds-h-s3-browser',
            { y: 36, opacity: 0, scale: 0.95 },
            { y: 0, opacity: 1, scale: 1, duration: 0.85 },
            5.2
          )
          .fromTo(
            '.sds-h-s3-mod',
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.45, stagger: 0.1 },
            5.65
          )
          .to(
            '.sds-h-s3-title, .sds-h-s3-browser',
            { y: -12, opacity: 0, duration: 0.45 },
            7.55
          )
          .set('.sds-h-s3', { autoAlpha: 0 }, 8.0)

        // ==========================================================
        // SCENE 04 — REALITY (8.0s -> 12.0s)
        // ==========================================================
        tl.set('.sds-h-s4', { autoAlpha: 1 }, 7.98)
          .fromTo(
            '.sds-h-s4-desc',
            { y: 10, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5 },
            8.08
          )
          .fromTo(
            '.sds-h-s4-line',
            { yPercent: 105, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.75, stagger: 0.12 },
            8.2
          )
          .fromTo(
            '.sds-h-s4-copy',
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6 },
            8.6
          )
          .fromTo(
            '.sds-h-s4-cta',
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, stagger: 0.1 },
            8.85
          )
          .fromTo(
            '.sds-h-s4-desktop',
            { y: 30, opacity: 0, scale: 0.96 },
            { y: 0, opacity: 1, scale: 1, duration: 0.9 },
            8.4
          )
          .fromTo(
            '.sds-h-s4-mobile',
            { y: 40, opacity: 0, scale: 0.94 },
            { y: 0, opacity: 1, scale: 1, duration: 0.85 },
            8.85
          )
          // Hold cleanly to exact 12.0s duration
          .to({}, { duration: 2.25 }, 9.75)

        if (prefersReduced && !forcePlay) {
          tl.progress(1)
          syncProgressUI(1, 12.0)
        } else {
          tl.play(0)
        }

        tlRef.current = tl
      }, rootRef)

      return () => ctx.revert()
    },
    [prefersReduced, syncProgressUI]
  )

  useEffect(() => {
    const cleanup = buildAndPlayTimeline(false)
    return () => cleanup?.()
  }, [buildAndPlayTimeline])

  // Reversible subtle ScrollTrigger parallax (no scroll hijacking)
  useEffect(() => {
    if (prefersReduced || !rootRef.current) return
    const ctx = gsap.context(() => {
      gsap.to('.sds-h-parallax-d', {
        y: -14,
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      })
      gsap.to('.sds-h-parallax-m', {
        y: -24,
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      })
    }, rootRef)
    return () => ctx.revert()
  }, [prefersReduced])

  const jumpToScene = (scene: (typeof SCENES)[number]) => {
    const tl = tlRef.current
    if (!tl) return
    if (scene.id === 3) {
      tl.pause(12.0)
      syncProgressUI(1, 12.0)
    } else {
      tl.play(scene.seekTime)
    }
  }

  const handleReplay = () => {
    if (!tlRef.current) {
      buildAndPlayTimeline(true)
      return
    }
    tlRef.current.restart()
  }

  return (
    <section
      ref={rootRef}
      aria-label="Shopify Dev Studio Hero"
      className="relative bg-[#F2EEE4] text-[#30332D] pt-4 sm:pt-6 pb-12 sm:pb-16 overflow-x-clip border-b border-[#C8BBA6]/80"
    >
      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-14">
        {/* Chapter Navigation & Progress Bar */}
        <div className="mb-6 pb-3 border-b border-[#C8BBA6]/70 flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Hero story chapters"
            className="flex flex-wrap items-center gap-1.5 sm:gap-2.5"
          >
            {SCENES.map((scene) => {
              const isCurrent = activeScene === scene.id
              return (
                <button
                  key={scene.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  onClick={() => jumpToScene(scene)}
                  className={cn(
                    'inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider transition-colors',
                    isCurrent
                      ? 'bg-[#30332D] text-[#F2EEE4]'
                      : 'text-[#8C7964] hover:text-[#30332D] hover:bg-[#E7DFD1]'
                  )}
                >
                  <span className={isCurrent ? 'text-[#B59A78]' : ''}>
                    {scene.code}
                  </span>
                  <span>{scene.label}</span>
                </button>
              )
            })}
          </div>

          <div className="flex items-center gap-2.5 ml-auto">
            <div
              className="hidden md:block w-24 h-1 rounded-full bg-[#DDD3C2] overflow-hidden"
              aria-hidden="true"
            >
              <div
                ref={progressBarRef}
                className="h-full bg-[#A65D48] transition-[width] duration-100"
                style={{ width: prefersReduced ? '100%' : '0%' }}
              />
            </div>
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#C8BBA6] bg-[#FAF8EB] font-mono text-[10px] uppercase tracking-wider text-[#30332D] hover:border-[#30332D] transition-colors"
            >
              <ArrowCounterClockwise size={12} />
              <span>Replay Story</span>
            </button>
            {activeScene < 3 && (
              <button
                type="button"
                onClick={() => jumpToScene(SCENES[3])}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#E7DFD1] font-mono text-[10px] uppercase tracking-wider text-[#30332D] hover:bg-[#DDD3C2] transition-colors"
              >
                <FastForward size={11} weight="fill" />
                <span>Skip Animation</span>
              </button>
            )}
          </div>
        </div>

        {/* Continuous Stage */}
        <div className="relative min-h-[480px] sm:min-h-[520px] flex items-center">
          {/* SCENE 01 — IDEAS (0–2.5s) */}
          <div
            aria-hidden={activeScene !== 0}
            className="sds-h-s1 absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none"
          >
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 flex items-center justify-center mb-4">
              <svg
                viewBox="0 0 260 260"
                className="sds-h-orbit absolute inset-0 w-full h-full"
                fill="none"
              >
                <ellipse
                  cx="130"
                  cy="130"
                  rx="114"
                  ry="46"
                  transform="rotate(-24 130 130)"
                  stroke="#B59A78"
                  strokeWidth="1.25"
                  strokeDasharray="540"
                />
                <ellipse
                  cx="130"
                  cy="130"
                  rx="114"
                  ry="46"
                  transform="rotate(28 130 130)"
                  stroke="#C8BBA6"
                  strokeWidth="1"
                  strokeDasharray="540"
                />
              </svg>
              <div
                className="sds-h-core w-24 h-24 sm:w-28 sm:h-28 rounded-full shadow-[0_24px_48px_rgba(48,51,45,0.16)]"
                style={{
                  background:
                    'radial-gradient(circle at 30% 28%, #FAF8EB 0%, #B59A78 52%, #A65D48 100%)',
                }}
              />
            </div>

            <div className="sds-h-s1-title space-y-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8C7964]">
                01 / AN IDEA TAKES FORM
              </span>
              <h2 className="font-display text-5xl sm:text-7xl font-semibold tracking-[-0.04em] text-[#30332D]">
                IDEAS<span className="text-[#A65D48]">.</span>
              </h2>
            </div>
          </div>

          {/* SCENE 02 — DESIGN (2.5–5.0s) */}
          <div
            aria-hidden={activeScene !== 1}
            className="sds-h-s2 absolute inset-0 flex items-center pointer-events-none"
          >
            <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A65D48]">
                  02 / VISUAL SYSTEM
                </span>
                <h2 className="sds-h-s2-title font-display text-5xl sm:text-7xl font-semibold tracking-[-0.04em] text-[#30332D]">
                  DESIGN<span className="text-[#A65D48]">.</span>
                </h2>
              </div>

              <div className="lg:col-span-6 grid grid-cols-2 gap-4">
                <div className="sds-h-plane p-5 bg-[#30332D] text-[#F2EEE4] space-y-3">
                  <span className="font-mono text-[10px] text-[#B59A78]">
                    TYPOGRAPHY
                  </span>
                  <p className="font-display text-3xl font-medium">Aa Bb</p>
                </div>
                <div className="sds-h-plane p-5 bg-[#E7DFD1] border border-[#C8BBA6] space-y-3">
                  <span className="font-mono text-[10px] text-[#8C7964]">
                    PALETTE
                  </span>
                  <div className="flex gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#F2EEE4] border border-[#C8BBA6]" />
                    <span className="w-6 h-6 rounded-full bg-[#30332D]" />
                    <span className="w-6 h-6 rounded-full bg-[#B59A78]" />
                    <span className="w-6 h-6 rounded-full bg-[#A65D48]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SCENE 03 — DEVELOP (5.0–8.0s) */}
          <div
            aria-hidden={activeScene !== 2}
            className="sds-h-s3 absolute inset-0 flex items-center pointer-events-none"
          >
            <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#777C61]">
                  03 / SHOPIFY ARCHITECTURE
                </span>
                <h2 className="sds-h-s3-title font-display text-5xl sm:text-6xl font-semibold tracking-[-0.04em] text-[#30332D]">
                  DEVELOP<span className="text-[#A65D48]">.</span>
                </h2>
              </div>

              <div className="lg:col-span-7">
                <div className="sds-h-s3-browser border border-[#C8BBA6] bg-[#FAF8EB] sds-browser-shadow overflow-hidden">
                  <div className="sds-h-s3-mod px-4 py-2 bg-[#E7DFD1] border-b border-[#C8BBA6] flex justify-between font-mono text-[10px] text-[#8C7964]">
                    <span>atelier-form.myshopify.com</span>
                    <span>OS 2.0 LIQUID</span>
                  </div>
                  <div className="p-5 sm:p-6 space-y-4 bg-[#F2EEE4]">
                    <div className="sds-h-s3-mod flex justify-between items-center border-b border-[#C8BBA6]/60 pb-3">
                      <span className="font-display text-sm font-semibold">
                        ATELIER FORM
                      </span>
                      <span className="font-mono text-[10px] text-[#8C7964]">
                        Objects · Lighting · Bag (02)
                      </span>
                    </div>
                    <div className="sds-h-s3-mod grid grid-cols-12 gap-4 items-center">
                      <div className="col-span-7 space-y-2">
                        <p className="font-display text-xl font-medium text-[#30332D]">
                          Sculpted stoneware for quiet interiors.
                        </p>
                        <span className="inline-block px-3.5 py-1.5 bg-[#30332D] text-[#F2EEE4] font-mono text-[10px]">
                          Add to Bag
                        </span>
                      </div>
                      <div className="col-span-5 aspect-[4/3] bg-[#30332D] flex items-center justify-center">
                        <span className="w-12 h-12 rounded-full border-[6px] border-[#B59A78]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SCENE 04 — REALITY (8.0–12.0s) */}
          <div
            aria-hidden={!prefersReduced && activeScene !== 3}
            className="sds-h-s4 w-full py-2"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
              {/* Left: Final Editorial Copy & CTAs */}
              <div className="lg:col-span-5 space-y-5">
                <p className="sds-h-s4-desc font-mono text-[11px] uppercase tracking-[0.16em] text-[#8C7964]">
                  STRATEGY · DESIGN · DEVELOPMENT · COMMERCE
                </p>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold leading-[0.98] tracking-[-0.035em] text-[#30332D]">
                  <span className="block overflow-hidden">
                    <span className="sds-h-s4-line block">YOU IMAGINE.</span>
                  </span>
                  <span className="block overflow-hidden">
                    <span className="sds-h-s4-line block text-[#A65D48]">
                      WE MAKE IT REAL.
                    </span>
                  </span>
                </h1>

                <p className="sds-h-s4-copy font-sans text-base sm:text-lg text-[#30332D]/82 leading-relaxed max-w-md">
                  We transform ambitious brand visions into distinctive Shopify experiences through thoughtful design, custom development and intelligent commerce systems.
                </p>

                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onStartProject}
                    className="sds-h-s4-cta inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#30332D] text-[#F2EEE4] font-mono text-xs uppercase tracking-wider hover:bg-[#A65D48] active:scale-[0.98] transition-all duration-300"
                  >
                    <span>START A PROJECT</span>
                    <ArrowUpRight size={15} />
                  </button>

                  <Link
                    to="/work"
                    className="sds-h-s4-cta inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#30332D]/35 bg-[#FAF8EB] text-[#30332D] font-mono text-xs uppercase tracking-wider hover:border-[#30332D] hover:bg-[#E7DFD1] active:scale-[0.98] transition-all duration-300"
                  >
                    <span>EXPLORE OUR WORK</span>
                  </Link>
                </div>
              </div>

              {/* Right: Coordinated Desktop + Mobile Storefront */}
              <div className="lg:col-span-7 relative sm:pr-10 sm:pb-8">
                <div className="sds-h-s4-desktop sds-h-parallax-d border border-[#C8BBA6] bg-[#FAF8EB] overflow-hidden sds-browser-shadow">
                  <div className="flex items-center justify-between px-4 py-2.5 bg-[#E7DFD1] border-b border-[#C8BBA6]">
                    <div className="flex gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#C8BBA6]" />
                      <span className="w-2 h-2 rounded-full bg-[#C8BBA6]" />
                      <span className="w-2 h-2 rounded-full bg-[#C8BBA6]" />
                    </div>
                    <span className="font-mono text-[10px] text-[#8C7964]">
                      atelier-form.myshopify.com
                    </span>
                    <span className="font-mono text-[10px] text-[#777C61]">
                      DESKTOP
                    </span>
                  </div>

                  <div className="p-5 sm:p-7 bg-[#F2EEE4] space-y-5">
                    <div className="flex items-center justify-between border-b border-[#C8BBA6]/70 pb-3">
                      <span className="font-display text-sm font-semibold tracking-tight">
                        ATELIER FORM
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[#8C7964]">
                        Collection 04 · Bag (02)
                      </span>
                    </div>

                    <div className="grid grid-cols-12 gap-5 items-center">
                      <div className="col-span-12 sm:col-span-6 space-y-3">
                        <span className="inline-block font-mono text-[10px] uppercase tracking-wider text-[#A65D48]">
                          Living Storefront
                        </span>
                        <p className="font-display text-2xl font-medium leading-[1.1] text-[#30332D]">
                          Considered commerce built for tactile brands.
                        </p>
                        <span className="inline-block px-4 py-1.5 rounded-full bg-[#30332D] text-[#F2EEE4] font-mono text-[10px]">
                          Shop Collection
                        </span>
                      </div>

                      <div className="col-span-12 sm:col-span-6 aspect-[4/3] bg-[#30332D] p-4 flex flex-col justify-between">
                        <span className="font-mono text-[9px] text-[#B59A78]">
                          01 / VESSEL PDP
                        </span>
                        <div className="mx-auto w-14 h-14 rounded-full border-[7px] border-[#B59A78] flex items-center justify-center">
                          <span className="w-4 h-4 rounded-full bg-[#A65D48]" />
                        </div>
                        <span className="font-mono text-[9px] text-[#F2EEE4]/70">
                          MATTE CLAY · OS 2.0
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Responsive Smartphone docked cleanly at bottom-right */}
                <div className="sds-h-s4-mobile sds-h-parallax-m mt-4 sm:mt-0 sm:absolute sm:-bottom-2 sm:right-0 w-48 sm:w-52 rounded-[26px] border border-[#30332D] bg-[#30332D] p-2 sds-clay-shadow mx-auto sm:mx-0">
                  <div className="rounded-[19px] bg-[#FAF8EB] p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-[#8C7964]">
                        MOBILE UX
                      </span>
                      <span className="w-6 h-1 rounded-full bg-[#C8BBA6]" />
                    </div>
                    <div className="bg-[#E7DFD1] p-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-display text-xs font-semibold text-[#30332D]">
                          Atelier 04
                        </span>
                        <span className="w-2 h-2 rounded-full bg-[#A65D48]" />
                      </div>
                      <div className="h-10 bg-[#30332D] flex items-center justify-center">
                        <span className="w-5 h-5 rounded-full border-[3px] border-[#B59A78]" />
                      </div>
                    </div>
                    <div className="w-full py-1.5 rounded-full bg-[#30332D] text-[#F2EEE4] text-center font-mono text-[10px]">
                      Add to Bag
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
