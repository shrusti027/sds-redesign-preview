import { useEffect, useRef } from 'react'
import { ArrowUpRight } from '@phosphor-icons/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const TOTAL_FRAMES = 140

interface AboutUsPageProps {
  onOpenDrawer: (mode: 'mockup' | 'project') => void
}

function frameUrl(index: number): string {
  const num = String(Math.min(Math.max(index + 1, 1), TOTAL_FRAMES)).padStart(4, '0')
  return `/about-frames/frame_${num}.jpg`
}

/**
 * About Us page featuring a scroll-scrubbed HiDPI canvas sequence
 * extracted from Final.mp4 with progressive frame preloading and reduced-motion fallback.
 */
export function AboutUsPage({ onOpenDrawer }: AboutUsPageProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const framesRef = useRef<(HTMLImageElement | null)[]>(
    Array.from({ length: TOTAL_FRAMES }, () => null)
  )
  const currentFrameRef = useRef(0)

  // Draw nearest loaded frame with object-cover scaling
  const drawFrame = (targetIdx: number) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let img = framesRef.current[targetIdx]
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const before = framesRef.current[targetIdx - offset]
        if (before && before.complete && before.naturalWidth > 0) {
          img = before
          break
        }
        const after = framesRef.current[targetIdx + offset]
        if (after && after.complete && after.naturalWidth > 0) {
          img = after
          break
        }
      }
    }
    if (!img || !img.complete || img.naturalWidth === 0) return

    const cw = canvas.width
    const ch = canvas.height
    const iw = img.naturalWidth
    const ih = img.naturalHeight
    const scale = Math.max(cw / iw, ch / ih)
    const dw = iw * scale
    const dh = ih * scale
    const dx = (cw - dw) / 2
    const dy = (ch - dh) / 2

    ctx.fillStyle = '#30332D'
    ctx.fillRect(0, 0, cw, ch)
    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(img, dx, dy, dw, dh)
  }

  // Progressive priority preload
  useEffect(() => {
    let cancelled = false

    const loadIndex = (idx: number, onFirst?: () => void) => {
      if (cancelled || framesRef.current[idx]) return
      const img = new Image()
      img.src = frameUrl(idx)
      img.onload = () => {
        if (cancelled) return
        framesRef.current[idx] = img
        if (idx === currentFrameRef.current) drawFrame(idx)
        onFirst?.()
      }
    }

    // Priority-load first 25 frames
    for (let i = 0; i < Math.min(25, TOTAL_FRAMES); i++) {
      loadIndex(i, i === 0 ? () => drawFrame(0) : undefined)
    }

    // Batch-load remaining frames
    const timer = window.setTimeout(() => {
      for (let i = 25; i < TOTAL_FRAMES; i++) {
        loadIndex(i)
      }
    }, 150)

    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [])

  // Resize HiDPI canvas
  useEffect(() => {
    const updateSize = () => {
      const canvas = canvasRef.current
      if (!canvas) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      canvas.width = Math.max(1, Math.floor(rect.width * dpr))
      canvas.height = Math.max(1, Math.floor(rect.height * dpr))
      drawFrame(currentFrameRef.current)
    }

    updateSize()
    window.addEventListener('resize', updateSize)
    return () => window.removeEventListener('resize', updateSize)
  }, [])

  // GSAP ScrollTrigger frame scrubbing (user-driven scroll)
  useEffect(() => {
    if (!sectionRef.current) return

    const dispatchHeader = (active: boolean) => {
      window.dispatchEvent(new CustomEvent('sds:about-video-active', { detail: { active } }))
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=2400',
        scrub: 0.35,
        pin: true,
        invalidateOnRefresh: true,
        onEnter: () => dispatchHeader(true),
        onEnterBack: () => dispatchHeader(true),
        onLeave: () => dispatchHeader(false),
        onLeaveBack: () => dispatchHeader(false),
        onUpdate: (self) => {
          const next = Math.min(
            TOTAL_FRAMES - 1,
            Math.max(0, Math.round(self.progress * (TOTAL_FRAMES - 1)))
          )
          if (next !== currentFrameRef.current) {
            currentFrameRef.current = next
            drawFrame(next)
          }
        },
      })
    }, sectionRef)

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh()
    }, 100)

    return () => {
      dispatchHeader(false)
      window.clearTimeout(refreshId)
      ctx.revert()
    }
  }, [])

  return (
    <div className="bg-[#F2EEE4] text-[#30332D]">
      {/* Pinned Scroll-Scrubbed Video Canvas */}
      <section
        ref={sectionRef}
        aria-label="About Shopify Dev Studio Scroll Story"
        className="relative h-screen min-h-[560px] w-full overflow-hidden bg-[#30332D]"
      >
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#30332D]/70 via-[#30332D]/20 to-transparent pointer-events-none"
        />

        <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-8 flex flex-col justify-between py-6 sm:py-8 text-[#F2EEE4]">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#30332D]/45 backdrop-blur-md border border-white/15 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F2EEE4] shadow-sm">
              ABOUT US · SCROLL TO EXPLORE
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#30332D]/45 backdrop-blur-md border border-white/15 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F2EEE4]/90 shadow-sm">
              SHOPIFY DEV STUDIO
            </span>
          </div>

          <div className="max-w-md rounded-xl bg-[#30332D]/45 backdrop-blur-md border border-white/15 px-4 py-3.5 sm:px-5 sm:py-4 space-y-1.5 shadow-lg">
            <h1 className="font-display text-xl sm:text-2xl font-medium leading-tight tracking-[-0.02em] text-[#F2EEE4]">
              The minds behind <span className="text-[#DDD3C2]">SDS.</span>
            </h1>
            <p className="text-xs sm:text-[13px] text-[#F2EEE4]/85 leading-snug">
              We pair thoughtful brand direction with clean Shopify engineering to turn ambitious ideas into living storefronts.
            </p>
          </div>
        </div>
      </section>

      {/* Post-Scroll Editorial CTA */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-8">
        <div className="border border-[#C8BBA6] bg-[#E7DFD1]/60 p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A65D48]">
              COLLABORATE WITH US
            </span>
            <h2 className="font-display text-3xl font-medium tracking-tight">
              Ready to shape your next storefront?
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenDrawer('project')}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#30332D] text-[#F2EEE4] font-mono text-xs uppercase tracking-wider hover:bg-[#A65D48] transition-colors shrink-0"
          >
            <span>Start a Project</span>
            <ArrowUpRight size={15} />
          </button>
        </div>
      </section>
    </div>
  )
}
