import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check } from '@phosphor-icons/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  MobileStorefrontFrame,
  StorefrontBrowserFrame,
} from '../storefront/StorefrontMockup'
import { cn } from '../../lib/utils'

gsap.registerPlugin(ScrollTrigger)

interface FirstLookExperienceProps {
  onRequestMockup: () => void
}

const DELIVERABLES = [
  'Responsive homepage concept for desktop and mobile',
  'Live interactive preview hosted on Vercel',
  'Direct Figma design file access',
]

/**
 * Signature interactive SDS First Look experience.
 * Layered desktop + overlapping mobile + Figma file indicator with GSAP entrance
 * and subtle pointer-driven depth on desktop.
 */
export function FirstLookExperience({
  onRequestMockup,
}: FirstLookExperienceProps) {
  const containerRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const desktopRef = useRef<HTMLDivElement>(null)
  const mobileRef = useRef<HTMLDivElement>(null)
  const figmaRef = useRef<HTMLDivElement>(null)
  const [focusDevice, setFocusDevice] = useState<'both' | 'mobile'>('both')

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 76%',
          once: true,
        },
      })

      tl.from(desktopRef.current, {
        y: 28,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
      })
        .from(
          mobileRef.current,
          {
            y: 36,
            opacity: 0,
            duration: 0.65,
            ease: 'power3.out',
          },
          '-=0.4'
        )
        .from(
          figmaRef.current,
          {
            y: -12,
            scale: 0.92,
            opacity: 0,
            duration: 0.45,
            ease: 'power2.out',
          },
          '-=0.3'
        )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  // Subtle pointer-driven depth on desktop only
  useEffect(() => {
    const stage = stageRef.current
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    if (!stage || reduced || isTouch) return

    const onMove = (e: MouseEvent) => {
      const rect = stage.getBoundingClientRect()
      const nx = (e.clientX - rect.left) / rect.width - 0.5
      const ny = (e.clientY - rect.top) / rect.height - 0.5
      gsap.to(desktopRef.current, {
        x: nx * 10,
        y: ny * 8,
        duration: 0.6,
        ease: 'power2.out',
      })
      gsap.to(mobileRef.current, {
        x: nx * -14,
        y: ny * -10,
        duration: 0.6,
        ease: 'power2.out',
      })
    }

    const onLeave = () => {
      gsap.to([desktopRef.current, mobileRef.current], {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: 'power2.out',
      })
    }

    stage.addEventListener('mousemove', onMove)
    stage.addEventListener('mouseleave', onLeave)
    return () => {
      stage.removeEventListener('mousemove', onMove)
      stage.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <section ref={containerRef} className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="bg-[#E7DFD1] border border-[#C8BBA6] p-6 sm:p-12 lg:p-14 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center px-3 py-1 bg-[#A65D48] text-[#F2EEE4] font-mono text-[11px] tracking-[0.14em] uppercase">
                  24H
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8C7964]">
                  THE SDS FIRST LOOK
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.06] tracking-[-0.025em] text-[#30332D]">
                Your storefront vision, in 24 hours.
              </h2>

              <p className="text-base text-[#30332D]/82 leading-relaxed">
                A complimentary, responsive homepage design preview — hosted for you to explore, with the Figma file included.
              </p>

              <ul className="space-y-3 pt-1">
                {DELIVERABLES.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-[#30332D]"
                  >
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-[#F2EEE4] border border-[#C8BBA6] flex items-center justify-center shrink-0">
                      <Check
                        size={12}
                        weight="bold"
                        className="text-[#777C61]"
                      />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 space-y-3">
                <button
                  type="button"
                  onClick={onRequestMockup}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#30332D] text-[#F2EEE4] font-mono text-xs tracking-wide hover:bg-[#A65D48] active:scale-[0.98] transition-all duration-300"
                >
                  <span>GET YOUR 24H MOCKUP</span>
                  <ArrowUpRight size={15} />
                </button>
                <p className="font-mono text-[11px] text-[#8C7964] leading-relaxed">
                  24-hour window begins once brand inputs and eligibility are confirmed with the studio.
                </p>
              </div>
            </div>

            {/* Layered Living Storefront Stage */}
            <div ref={stageRef} className="lg:col-span-7 relative pb-6 sm:pb-12">
              {/* Interactive Focus Toggle + Floating Figma Indicator */}
              <div className="flex items-center justify-between mb-3">
                <div
                  ref={figmaRef}
                  className="inline-flex items-center gap-2 px-3 py-1 bg-[#F2EEE4] border border-[#C8BBA6] font-mono text-[10px] text-[#30332D]"
                >
                  <span className="w-2 h-2 rounded-full bg-[#A65D48]" />
                  <span>FIGMA FILE + VERCEL PREVIEW</span>
                </div>
                <div className="hidden sm:inline-flex border border-[#C8BBA6] bg-[#F2EEE4]">
                  {(['both', 'mobile'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setFocusDevice(m)}
                      className={cn(
                        'px-2.5 py-1 font-mono text-[10px] uppercase transition-colors',
                        focusDevice === m
                          ? 'bg-[#30332D] text-[#F2EEE4]'
                          : 'text-[#8C7964]'
                      )}
                    >
                      {m === 'both' ? 'Desktop' : 'Mobile Focus'}
                    </button>
                  ))}
                </div>
              </div>

              <div
                ref={desktopRef}
                className={cn(
                  'transition-opacity duration-300',
                  focusDevice === 'mobile' ? 'opacity-45' : 'opacity-100'
                )}
              >
                <StorefrontBrowserFrame
                  urlLabel="preview.shopifydevstudio.tech/first-look"
                  brandTitle="Your Brand Concept"
                  collectionTag="SDS First Look · Desktop"
                  headline="Bespoke storefront direction built around your product line."
                  canvasColor="#F2EEE4"
                  surfaceColor="#DDD3C2"
                  inkColor="#30332D"
                  accentColor="#A65D48"
                  isConcept
                />
              </div>

              <div
                ref={mobileRef}
                className="mt-4 sm:mt-0 sm:absolute sm:-bottom-2 sm:right-4 z-10 mx-auto sm:mx-0 flex justify-center"
              >
                <MobileStorefrontFrame
                  brandTitle="Mobile View"
                  tag="RESPONSIVE PREVIEW"
                  accentColor="#777C61"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
