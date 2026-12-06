import { useEffect, useRef } from 'react'
import { ArrowUpRight, Check } from '@phosphor-icons/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  MobileStorefrontFrame,
  StorefrontBrowserFrame,
} from '../storefront/StorefrontMockup'

gsap.registerPlugin(ScrollTrigger)

interface FirstLookSectionProps {
  onRequestMockup: () => void
}

const DELIVERABLES = [
  'Responsive homepage concept for desktop and mobile',
  'Live interactive preview hosted on Vercel',
  'Direct Figma design file access',
]

export function FirstLookSection({ onRequestMockup }: FirstLookSectionProps) {
  const containerRef = useRef<HTMLElement>(null)
  const desktopRef = useRef<HTMLDivElement>(null)
  const mobileRef = useRef<HTMLDivElement>(null)
  const badgeRef = useRef<HTMLDivElement>(null)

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
          badgeRef.current,
          {
            scale: 0.92,
            opacity: 0,
            duration: 0.5,
            ease: 'power2.out',
          },
          '-=0.35'
        )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Flowing Editorial Parchment Panel */}
        <div className="rounded-[28px] bg-[#E7DFD1] border border-[#C8BBA6] p-6 sm:p-12 lg:p-14 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3">
                <span
                  ref={badgeRef}
                  className="inline-flex items-center px-3 py-1 rounded-full bg-[#A65D48] text-[#F2EEE4] font-mono text-[11px] tracking-[0.14em] uppercase"
                >
                  24H
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8C7964]">
                  THE SDS FIRST LOOK
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.08] tracking-[-0.025em] text-[#30332D]">
                Your storefront vision, in 24 hours.
              </h2>

              <p className="text-base text-[#30332D]/82 leading-relaxed">
                A complimentary, responsive homepage design preview—hosted for you to explore, with the Figma file included.
              </p>

              <ul className="space-y-3 pt-1">
                {DELIVERABLES.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#30332D]">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-[#F2EEE4] border border-[#C8BBA6] flex items-center justify-center shrink-0">
                      <Check size={12} weight="bold" className="text-[#777C61]" />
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
                  <span>Get Your 24H Mockup</span>
                  <ArrowUpRight size={15} />
                </button>
                <p className="font-mono text-[11px] text-[#8C7964] leading-relaxed">
                  24-hour window begins once brand inputs and eligibility are confirmed with the studio.
                </p>
              </div>
            </div>

            {/* Desktop first, Mobile second composition */}
            <div className="lg:col-span-7 relative pb-6 sm:pb-10">
              <div ref={desktopRef}>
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
                className="mt-4 sm:mt-0 sm:absolute sm:-bottom-2 sm:right-4 z-10"
              >
                <MobileStorefrontFrame
                  brandTitle="Mobile View"
                  tag="FIGMA + VERCEL"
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
