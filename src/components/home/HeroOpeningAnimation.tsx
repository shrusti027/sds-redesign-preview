import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowCounterClockwise,
  ArrowUpRight,
  FastForward,
  Sparkle,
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
  { id: 0, code: '01', label: 'IDEAS', seekTime: 0.05 },
  { id: 1, code: '02', label: 'DESIGN', seekTime: 1.6 },
  { id: 2, code: '03', label: 'DEVELOP', seekTime: 3.35 },
  { id: 3, code: '04', label: 'REALITY', seekTime: 8.0 },
]

/**
 * Independent Homepage Hero Opening Animation (V2):
 * Ideas (0–1.5s) -> Design (1.5–3.2s) -> Develop (3.2–5.3s) -> Imagination Becomes Reality (5.3–8.0s).
 * Includes an always-above-the-fold chapter & replay bar, zero device/text overlap in Scene 04,
 * reversible ScrollTrigger parallax, and immediate Scene 04 fallback for prefers-reduced-motion.
 */
export function HeroOpeningAnimation({
  onStartProject,
}: HeroOpeningAnimationProps) {
  const rootRef = useRef<HTMLElement>(null)
  const tlRef = useRef<gsap.core.Timeline | null>(null)
  const [prefersReduced] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const [activeScene, setActiveScene] = useState<SceneId>(prefersReduced ? 3 : 0)
  const [progress, setProgress] = useState(prefersReduced ? 1 : 0)

  const buildAndPlayTimeline = useCallback((forcePlay = false) => {
    if (!rootRef.current) return
    tlRef.current?.kill()

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        paused: prefersReduced && !forcePlay,
        defaults: { ease: 'power3.out' },
        onUpdate: () => {
          const p = tl.progress()
          setProgress(p)
          const t = tl.time()
          if (t < 1.55) setActiveScene(0)
          else if (t < 3.25) setActiveScene(1)
          else if (t < 5.35) setActiveScene(2)
          else setActiveScene(3)
        },
      })

      gsap.set('.sds-s1-wrap', { autoAlpha: 0 })
      gsap.set('.sds-s2-wrap', { autoAlpha: 0 })
      gsap.set('.sds-s3-wrap', { autoAlpha: 0 })
      gsap.set('.sds-s4-wrap', { autoAlpha: 0 })

      // ==========================================================
      // SCENE 01 — IDEAS. (0.0s -> 1.55s)
      // ==========================================================
      tl.set('.sds-s1-wrap', { autoAlpha: 1 }, 0)
        .fromTo(
          '.sds-s1-char',
          { yPercent: 118, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.68,
            stagger: 0.05,
            ease: 'power4.out',
          },
          0.04
        )
        .fromTo(
          '.sds-s1-orbit',
          { strokeDashoffset: 480, opacity: 0 },
          {
            strokeDashoffset: 0,
            opacity: 0.7,
            duration: 0.9,
            ease: 'power2.out',
          },
          0.08
        )
        .fromTo(
          '.sds-s1-sphere',
          { x: -260, y: -120, scale: 0.4, opacity: 0 },
          {
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.92,
            ease: 'back.out(1.45)',
          },
          0.14
        )
        .fromTo(
          '.sds-s1-sub',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.42 },
          0.42
        )
        .to(
          '.sds-s1-char',
          {
            yPercent: -112,
            opacity: 0,
            duration: 0.36,
            stagger: 0.025,
            ease: 'power2.in',
          },
          1.26
        )
        .to(
          '.sds-s1-sphere, .sds-s1-orbit, .sds-s1-sub',
          { opacity: 0, scale: 0.85, duration: 0.3 },
          1.28
        )
        .set('.sds-s1-wrap', { autoAlpha: 0 }, 1.62)

      // ==========================================================
      // SCENE 02 — DESIGN. (1.55s -> 3.25s)
      // ==========================================================
      tl.set('.sds-s2-wrap', { autoAlpha: 1 }, 1.54)
        .fromTo(
          '.sds-s2-char',
          { yPercent: 115, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.58,
            stagger: 0.04,
            ease: 'power4.out',
          },
          1.56
        )
        .fromTo(
          '.sds-s2-draw',
          { strokeDashoffset: 640 },
          {
            strokeDashoffset: 0,
            duration: 0.85,
            stagger: 0.08,
            ease: 'power2.inOut',
          },
          1.64
        )
        .fromTo(
          '.sds-s2-fragment',
          { scale: 0.92, y: 20, opacity: 0 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 0.52,
            stagger: 0.08,
          },
          1.84
        )
        .to(
          '.sds-s2-fragment',
          { y: -16, opacity: 0, duration: 0.34, stagger: 0.04 },
          2.92
        )
        .to(
          '.sds-s2-char',
          { yPercent: -108, opacity: 0, duration: 0.34, stagger: 0.02 },
          2.95
        )
        .to('.sds-s2-svg', { opacity: 0, duration: 0.3 }, 2.98)
        .set('.sds-s2-wrap', { autoAlpha: 0 }, 3.32)

      // ==========================================================
      // SCENE 03 — DEVELOP. (3.25s -> 5.35s)
      // ==========================================================
      tl.set('.sds-s3-wrap', { autoAlpha: 1 }, 3.2)
        .fromTo(
          '.sds-s3-char',
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.54,
            stagger: 0.035,
            ease: 'power4.out',
          },
          3.24
        )
        .fromTo(
          '.sds-s3-browser',
          {
            y: 38,
            opacity: 0,
            rotateX: 8,
            rotateY: -4,
            scale: 0.95,
          },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            duration: 0.72,
            ease: 'power3.out',
          },
          3.34
        )
        .fromTo(
          '.sds-s3-ui',
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, stagger: 0.07 },
          3.64
        )
        .fromTo(
          '.sds-s3-mask',
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.65,
            ease: 'power3.inOut',
          },
          3.9
        )
        .to(
          '.sds-s3-char',
          { yPercent: -108, opacity: 0, duration: 0.34, stagger: 0.02 },
          5.04
        )
        .to(
          '.sds-s3-browser',
          { opacity: 0, y: -14, scale: 0.98, duration: 0.38 },
          5.06
        )
        .set('.sds-s3-wrap', { autoAlpha: 0 }, 5.44)

      // ==========================================================
      // SCENE 04 — IMAGINATION BECOMES REALITY (5.35s -> 8.0s)
      // ==========================================================
      tl.set('.sds-s4-wrap', { autoAlpha: 1 }, 5.32)
        .fromTo(
          '.sds-s4-kicker',
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.42 },
          5.36
        )
        .fromTo(
          '.sds-s4-line',
          { yPercent: 108, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.09,
            ease: 'power4.out',
          },
          5.44
        )
        .fromTo(
          '.sds-s4-body',
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          5.72
        )
        .fromTo(
          '.sds-s4-cta',
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.46, stagger: 0.07 },
          5.88
        )
        .fromTo(
          '.sds-s4-desktop',
          { y: 32, opacity: 0, rotateY: -5, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            rotateY: 0,
            scale: 1,
            duration: 0.82,
            ease: 'power3.out',
          },
          5.62
        )
        .fromTo(
          '.sds-s4-mobile',
          { y: 42, x: 18, opacity: 0, scale: 0.92 },
          {
            y: 0,
            x: 0,
            opacity: 1,
            scale: 1,
            duration: 0.78,
            ease: 'power3.out',
          },
          6.02
        )

      if (prefersReduced && !forcePlay) {
        tl.progress(1)
        setActiveScene(3)
        setProgress(1)
      } else {
        tl.play(0)
      }

      tlRef.current = tl
    }, rootRef)

    return () => {
      ctx.revert()
    }
  }, [prefersReduced])

  useEffect(() => {
    const cleanup = buildAndPlayTimeline(false)
    return () => {
      cleanup?.()
    }
  }, [buildAndPlayTimeline])

  // Reversible subtle parallax on scroll without scroll hijacking
  useEffect(() => {
    if (prefersReduced || !rootRef.current) return
    const ctx = gsap.context(() => {
      gsap.to('.sds-parallax-desktop', {
        y: -16,
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      })
      gsap.to('.sds-parallax-mobile', {
        y: -28,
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
    setActiveScene(scene.id)
    if (scene.id === 3) {
      tl.pause(scene.seekTime)
      setProgress(1)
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
      aria-label="Shopify Dev Studio Hero Showcase"
      className="relative bg-[#F2EEE4] text-[#30332D] pt-4 sm:pt-6 pb-10 sm:pb-14 overflow-x-clip border-b border-[#C8BBA6]/80"
    >
      {/* Ultra-subtle architectural grid lines */}
      <div
        aria-hidden="true"
        className="absolute inset-0 sds-arch-grid opacity-35 pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_82%)]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8">
        {/* Always-Above-the-Fold Storyboard Progress & Controls Bar */}
        <div className="mb-4 sm:mb-6 pb-3 border-b border-[#C8BBA6]/70 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2.5">
            {SCENES.map((scene) => {
              const isCurrent = activeScene === scene.id
              return (
                <button
                  key={scene.id}
                  type="button"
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
                className="h-full bg-[#A65D48] transition-[width] duration-150"
                style={{ width: `${Math.round(progress * 100)}%` }}
              />
            </div>
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#C8BBA6] bg-[#FAF7F0] font-mono text-[10px] uppercase tracking-wider text-[#30332D] hover:border-[#30332D] transition-colors"
            >
              <ArrowCounterClockwise size={12} />
              <span>Replay 8s Story</span>
            </button>
            {activeScene < 3 && (
              <button
                type="button"
                onClick={() => jumpToScene(SCENES[3])}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#E7DFD1] font-mono text-[10px] uppercase tracking-wider text-[#30332D] hover:bg-[#DDD3C2] transition-colors"
              >
                <FastForward size={11} weight="fill" />
                <span>Skip</span>
              </button>
            )}
          </div>
        </div>

        {/* Stage Canvas: reserves full Scene 04 height cleanly */}
        <div className="relative min-h-[460px] sm:min-h-[500px] lg:min-h-[520px] flex items-center">
          {/* =====================================================
              SCENE 01 — IDEAS.
          ===================================================== */}
          <div
            aria-hidden={activeScene !== 0}
            className="sds-s1-wrap absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none"
          >
            <svg
              viewBox="0 0 420 180"
              className="sds-s1-orbit absolute w-[300px] sm:w-[460px] h-auto pointer-events-none"
              fill="none"
            >
              <ellipse
                cx="210"
                cy="90"
                rx="192"
                ry="62"
                transform="rotate(-8 210 90)"
                stroke="#C8BBA6"
                strokeWidth="1"
                strokeDasharray="480"
              />
            </svg>

            <span className="sds-s1-sub font-mono text-[11px] uppercase tracking-[0.2em] text-[#8C7964] mb-3">
              01 / THE ORIGIN
            </span>
            <div className="flex items-baseline justify-center overflow-hidden py-2">
              {'IDEAS'.split('').map((ch, idx) => (
                <span
                  key={idx}
                  className="sds-s1-char inline-block font-display text-[4.25rem] sm:text-[7.25rem] lg:text-[9rem] font-semibold leading-[0.9] tracking-[-0.04em] text-[#30332D] drop-shadow-[0_14px_24px_rgba(48,51,45,0.08)]"
                >
                  {ch}
                </span>
              ))}
              <span
                className="sds-s1-sphere inline-block ml-1.5 sm:ml-3 w-5 h-5 sm:w-8 sm:h-8 rounded-full shadow-[0_10px_24px_rgba(166,93,72,0.42)]"
                style={{
                  background:
                    'radial-gradient(circle at 32% 28%, #C97D67 0%, #A65D48 58%, #7F4231 100%)',
                }}
              />
            </div>
            <p className="sds-s1-sub mt-4 font-sans text-sm sm:text-base text-[#8C7964] max-w-md">
              Every living storefront begins as an unbuilt vision.
            </p>
          </div>

          {/* =====================================================
              SCENE 02 — DESIGN.
          ===================================================== */}
          <div
            aria-hidden={activeScene !== 1}
            className="sds-s2-wrap absolute inset-0 flex items-center pointer-events-none"
          >
            <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A65D48]">
                  02 / VISUAL ARCHITECTURE
                </span>
                <div className="overflow-hidden py-1">
                  {'DESIGN.'.split('').map((ch, idx) => (
                    <span
                      key={idx}
                      className={cn(
                        'sds-s2-char inline-block font-display text-[3.75rem] sm:text-[6.25rem] lg:text-[7.75rem] font-semibold leading-[0.92] tracking-[-0.04em]',
                        ch === '.' ? 'text-[#A65D48]' : 'text-[#30332D]'
                      )}
                    >
                      {ch}
                    </span>
                  ))}
                </div>
                <p className="font-sans text-sm sm:text-base text-[#30332D]/78 max-w-md">
                  Asymmetric editorial composition, calibrated typography and warm material tokens.
                </p>
              </div>

              <div className="lg:col-span-5 relative h-60 sm:h-72">
                <svg
                  viewBox="0 0 400 280"
                  className="sds-s2-svg w-full h-full overflow-visible"
                  fill="none"
                >
                  <rect
                    x="18"
                    y="16"
                    width="220"
                    height="230"
                    rx="16"
                    stroke="#C8BBA6"
                    strokeWidth="1.25"
                    strokeDasharray="640"
                    className="sds-s2-draw"
                  />
                  <circle
                    cx="274"
                    cy="126"
                    r="78"
                    stroke="#B59A78"
                    strokeWidth="1.5"
                    strokeDasharray="640"
                    className="sds-s2-draw"
                  />
                  <line
                    x1="8"
                    y1="142"
                    x2="386"
                    y2="142"
                    stroke="#A65D48"
                    strokeWidth="1"
                    strokeDasharray="640"
                    className="sds-s2-draw"
                  />
                </svg>

                <div className="sds-s2-fragment absolute top-5 left-6 w-44 rounded-2xl bg-[#30332D] text-[#F2EEE4] p-4 shadow-xl">
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#B59A78]">
                    TYPE &amp; PALETTE
                  </span>
                  <p className="font-display text-lg font-medium mt-1">
                    Aa Bb 01
                  </p>
                  <div className="mt-3 flex gap-1.5">
                    <span className="w-3.5 h-3.5 rounded-full bg-[#F2EEE4]" />
                    <span className="w-3.5 h-3.5 rounded-full bg-[#B59A78]" />
                    <span className="w-3.5 h-3.5 rounded-full bg-[#A65D48]" />
                    <span className="w-3.5 h-3.5 rounded-full bg-[#777C61]" />
                  </div>
                </div>

                <div className="sds-s2-fragment absolute bottom-4 right-4 w-48 rounded-2xl bg-[#E7DFD1] border border-[#C8BBA6] p-4 shadow-lg">
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#8C7964]">
                    EDITORIAL RATIO
                  </span>
                  <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                    <div className="col-span-2 h-8 rounded bg-[#DDD3C2]" />
                    <div className="col-span-1 h-8 rounded bg-[#B59A78]/60" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =====================================================
              SCENE 03 — DEVELOP.
          ===================================================== */}
          <div
            aria-hidden={activeScene !== 2}
            className="sds-s3-wrap absolute inset-0 flex items-center pointer-events-none"
            style={{ perspective: '1200px' }}
          >
            <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#777C61]">
                  03 / STOREFRONT ENGINEERING
                </span>
                <div className="overflow-hidden py-1">
                  {'DEVELOP.'.split('').map((ch, idx) => (
                    <span
                      key={idx}
                      className={cn(
                        'sds-s3-char inline-block font-display text-[3.25rem] sm:text-[5rem] lg:text-[6rem] font-semibold leading-[0.94] tracking-[-0.04em]',
                        ch === '.' ? 'text-[#A65D48]' : 'text-[#30332D]'
                      )}
                    >
                      {ch}
                    </span>
                  ))}
                </div>
                <p className="font-sans text-sm sm:text-base text-[#30332D]/78 max-w-sm">
                  Staggered assembly of modular Shopify Liquid sections, product cards and cart flows.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="sds-s3-browser rounded-2xl border border-[#C8BBA6] bg-[#FAF7F0] overflow-hidden sds-browser-shadow">
                  <div className="sds-s3-ui flex items-center justify-between px-4 py-2.5 bg-[#E7DFD1] border-b border-[#C8BBA6]">
                    <div className="flex gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#C8BBA6]" />
                      <span className="w-2 h-2 rounded-full bg-[#C8BBA6]" />
                      <span className="w-2 h-2 rounded-full bg-[#C8BBA6]" />
                    </div>
                    <span className="font-mono text-[10px] text-[#8C7964]">
                      atelier-form.myshopify.com
                    </span>
                    <span className="font-mono text-[10px] text-[#777C61]">
                      OS 2.0
                    </span>
                  </div>

                  <div className="p-5 sm:p-6 space-y-4 bg-[#F2EEE4]">
                    <div className="sds-s3-ui flex items-center justify-between pb-3 border-b border-[#C8BBA6]/60">
                      <span className="font-display text-sm font-semibold tracking-tight">
                        ATELIER FORM
                      </span>
                      <div className="hidden sm:flex gap-5 font-mono text-[10px] uppercase tracking-widest text-[#8C7964]">
                        <span>Objects</span>
                        <span>Lighting</span>
                        <span>Journal</span>
                        <span className="text-[#30332D]">Bag (02)</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-12 gap-4 items-center">
                      <div className="col-span-12 sm:col-span-6 space-y-2.5">
                        <span className="sds-s3-ui inline-block font-mono text-[10px] uppercase tracking-widest text-[#A65D48]">
                          Edition No. 04 · Ceramic
                        </span>
                        <h3 className="sds-s3-ui font-display text-xl sm:text-2xl font-medium leading-tight text-[#30332D]">
                          Sculpted stoneware shaped for quiet interiors.
                        </h3>
                        <div className="sds-s3-ui flex items-center gap-3 pt-1">
                          <span className="px-4 py-1.5 rounded-full bg-[#30332D] text-[#F2EEE4] font-mono text-[10px]">
                            Add to Bag
                          </span>
                          <div className="flex gap-1.5">
                            <span className="w-3 h-3 rounded-full bg-[#30332D]" />
                            <span className="w-3 h-3 rounded-full bg-[#B59A78]" />
                            <span className="w-3 h-3 rounded-full bg-[#A65D48]" />
                          </div>
                        </div>
                      </div>

                      <div className="col-span-12 sm:col-span-6">
                        <div className="sds-s3-mask aspect-[4/3] rounded-xl bg-[#30332D] p-4 flex flex-col justify-between text-[#F2EEE4]">
                          <div className="flex justify-between font-mono text-[10px] text-[#B59A78]">
                            <span>VESSEL 04</span>
                            <span>IN STOCK</span>
                          </div>
                          <div className="mx-auto my-auto w-16 h-16 rounded-full border-[8px] border-[#B59A78] flex items-center justify-center">
                            <span className="w-5 h-5 rounded-full bg-[#A65D48]" />
                          </div>
                          <div className="flex justify-between font-mono text-[9px] text-[#F2EEE4]/70">
                            <span>MATTE SAND GLAZE</span>
                            <span>OS 2.0</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Mini product catalog strip */}
                    <div className="sds-s3-ui grid grid-cols-3 gap-2.5 pt-2 border-t border-[#C8BBA6]/60">
                      {['01 Vessel', '02 Sconce', '03 Tray'].map((p) => (
                        <div
                          key={p}
                          className="rounded-lg bg-[#E7DFD1]/80 px-3 py-2 flex items-center justify-between font-mono text-[10px] text-[#30332D]"
                        >
                          <span>{p}</span>
                          <span className="text-[#8C7964]">View</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =====================================================
              SCENE 04 — IMAGINATION BECOMES REALITY
          ===================================================== */}
          <div
            aria-hidden={activeScene !== 3}
            className="sds-s4-wrap w-full py-2"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
              {/* Final Editorial Statement & CTAs */}
              <div className="lg:col-span-5 space-y-5">
                <div className="sds-s4-kicker inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E7DFD1] border border-[#C8BBA6]">
                  <Sparkle size={12} weight="fill" className="text-[#A65D48]" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#30332D]">
                    CREATIVE SHOPIFY &amp; DIGITAL COMMERCE STUDIO
                  </span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.85rem] font-semibold leading-[0.98] tracking-[-0.035em] text-[#30332D]">
                  <span className="block overflow-hidden">
                    <span className="sds-s4-line block">BUILD WHAT</span>
                  </span>
                  <span className="block overflow-hidden">
                    <span className="sds-s4-line block">
                      YOU <span className="text-[#A65D48]">IMAGINE.</span>
                    </span>
                  </span>
                </h1>

                <p className="sds-s4-body font-sans text-base sm:text-lg text-[#30332D]/82 leading-relaxed max-w-md">
                  We turn the websites people imagine into digital experiences they can actually experience.
                </p>

                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onStartProject}
                    className="sds-s4-cta inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#30332D] text-[#F2EEE4] font-mono text-xs uppercase tracking-wider hover:bg-[#A65D48] active:scale-[0.98] transition-all duration-300"
                  >
                    <span>START A PROJECT</span>
                    <ArrowUpRight size={15} />
                  </button>

                  <Link
                    to="/work"
                    className="sds-s4-cta inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#30332D]/35 bg-[#FAF7F0] text-[#30332D] font-mono text-xs uppercase tracking-wider hover:border-[#30332D] hover:bg-[#E7DFD1] active:scale-[0.98] transition-all duration-300"
                  >
                    <span>EXPLORE OUR WORK</span>
                  </Link>
                </div>
              </div>

              {/* Balanced Desktop + Offset Smartphone Composition (Zero text overlap!) */}
              <div
                className="lg:col-span-7 relative sm:pr-10 sm:pb-8"
                style={{ perspective: '1200px' }}
              >
                <div className="sds-s4-desktop sds-parallax-desktop rounded-2xl border border-[#C8BBA6] bg-[#FAF7F0] overflow-hidden sds-browser-shadow">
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
                      DESKTOP STOREFRONT
                    </span>
                  </div>

                  <div className="p-5 sm:p-7 bg-[#F2EEE4] space-y-5">
                    <div className="flex items-center justify-between border-b border-[#C8BBA6]/70 pb-3">
                      <span className="font-display text-sm font-semibold tracking-tight">
                        ATELIER FORM
                      </span>
                      <div className="hidden sm:flex items-center gap-4 font-mono text-[10px] uppercase tracking-widest text-[#8C7964]">
                        <span>Objects</span>
                        <span>Collections</span>
                        <span>About</span>
                        <span className="text-[#30332D]">Bag (02)</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-12 gap-5 items-center">
                      <div className="col-span-12 sm:col-span-6 space-y-3">
                        <span className="inline-block font-mono text-[10px] uppercase tracking-wider text-[#A65D48]">
                          Collection 04 · Ceramic
                        </span>
                        <p className="font-display text-2xl font-medium leading-[1.1] text-[#30332D]">
                          Considered commerce built for tactile brands.
                        </p>
                        <div className="flex items-center gap-3 pt-1">
                          <span className="inline-block px-4 py-1.5 rounded-full bg-[#30332D] text-[#F2EEE4] font-mono text-[10px]">
                            Shop Collection
                          </span>
                          <div className="flex gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#30332D]" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#B59A78]" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#A65D48]" />
                          </div>
                        </div>
                      </div>

                      {/* Dark Forest Ink sculptural product showcase panel */}
                      <div className="col-span-12 sm:col-span-6 aspect-[4/3] rounded-xl bg-[#30332D] p-4 flex flex-col justify-between">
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

                    <div className="grid grid-cols-3 gap-2.5 pt-2 border-t border-[#C8BBA6]/60">
                      {['Vessel 04', 'Sconce 02', 'Tray 01'].map((item) => (
                        <div
                          key={item}
                          className="rounded-lg bg-[#E7DFD1]/70 px-3 py-2 font-mono text-[10px] text-[#30332D] flex items-center justify-between"
                        >
                          <span>{item}</span>
                          <span className="text-[#8C7964]">→</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Responsive Smartphone docked cleanly at bottom-right (never obscures desktop copy) */}
                <div className="sds-s4-mobile sds-parallax-mobile mt-4 sm:mt-0 sm:absolute sm:-bottom-2 sm:right-0 w-48 sm:w-52 rounded-[26px] border border-[#30332D] bg-[#30332D] p-2 sds-clay-shadow mx-auto sm:mx-0">
                  <div className="rounded-[19px] bg-[#FAF7F0] p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-[#8C7964]">
                        MOBILE UX
                      </span>
                      <span className="w-6 h-1 rounded-full bg-[#C8BBA6]" />
                    </div>
                    <div className="rounded-xl bg-[#E7DFD1] p-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-display text-xs font-semibold text-[#30332D]">
                          Atelier 04
                        </span>
                        <span className="w-2 h-2 rounded-full bg-[#A65D48]" />
                      </div>
                      <div className="h-10 rounded-lg bg-[#30332D] flex items-center justify-center">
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
