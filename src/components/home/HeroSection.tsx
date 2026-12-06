import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight } from '@phosphor-icons/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HeroSculpture } from '../three/HeroSculpture'
import {
  MobileStorefrontFrame,
  StorefrontBrowserFrame,
} from '../storefront/StorefrontMockup'
import { SITE_CONFIG } from '../../data/site'

gsap.registerPlugin(ScrollTrigger)

interface HeroSectionProps {
  onStartProject: () => void
}

export function HeroSection({ onStartProject }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const desktopRef = useRef<HTMLDivElement>(null)
  const mobileRef = useRef<HTMLDivElement>(null)
  const sculptureRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const ctx = gsap.context(() => {
      if (desktopRef.current && mobileRef.current && sculptureRef.current) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=420',
            scrub: 0.7,
          },
        })

        tl.to(
          sculptureRef.current,
          { y: -28, scale: 0.94, opacity: 0.78, ease: 'none' },
          0
        )
          .fromTo(
            desktopRef.current,
            { y: 24 },
            { y: -12, ease: 'none' },
            0
          )
          .fromTo(
            mobileRef.current,
            { y: 42 },
            { y: -22, ease: 'none' },
            0
          )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative pt-8 sm:pt-14 pb-16 sm:pb-24 overflow-x-clip"
    >
      {/* Subtle architectural hairline backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[560px] sds-arch-grid opacity-45 pointer-events-none [mask-image:linear-gradient(to_bottom,black_30%,transparent)]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-[#E7DFD1] border border-[#C8BBA6]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#777C61]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#30332D]">
                Creative Shopify &amp; Digital Commerce Studio
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-medium leading-[1.03] tracking-[-0.03em] text-[#30332D] max-w-2xl">
              We turn your vision into a{' '}
              <span className="text-[#A65D48]">living</span> storefront.
            </h1>

            <p className="text-base sm:text-lg text-[#30332D]/82 leading-relaxed max-w-xl">
              {SITE_CONFIG.supportLine}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#30332D] text-[#F2EEE4] font-mono text-xs tracking-wide hover:bg-[#A65D48] active:scale-[0.98] transition-all duration-300"
              >
                <span>Start a Project</span>
                <ArrowUpRight size={15} />
              </button>

              <Link
                to="/work"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#30332D]/30 bg-[#FAF7F0]/70 text-[#30332D] font-mono text-xs tracking-wide hover:border-[#30332D] hover:bg-[#E7DFD1] active:scale-[0.98] transition-all duration-300"
              >
                <span>See Our Work</span>
              </Link>
            </div>

            <div className="pt-4 flex items-center gap-3 font-mono text-[11px] text-[#8C7964]">
              <ArrowDown size={13} className="text-[#A65D48]" />
              <span>Scroll to explore architecture &amp; storefront craft</span>
            </div>
          </div>

          {/* Right Column: One Restrained 3D Architectural Form + Layered Storefront Previews */}
          <div className="lg:col-span-5 relative">
            {/* Subtle 3D sculptural ring behind storefront frame */}
            <div
              ref={sculptureRef}
              className="hidden sm:block absolute -top-10 -right-8 w-56 h-56 pointer-events-none opacity-85"
            >
              <HeroSculpture />
            </div>

            <div className="relative pt-4 sm:pt-8">
              <div ref={desktopRef}>
                <StorefrontBrowserFrame
                  urlLabel="storefront-architecture.myshopify.com"
                  brandTitle="Kanso Botanicals"
                  collectionTag="Concept Storefront · OS 2.0"
                  headline="Calm editorial commerce, built natively in Liquid."
                  canvasColor="#FAF7F0"
                  surfaceColor="#E7DFD1"
                  inkColor="#30332D"
                  accentColor="#777C61"
                  isConcept
                />
              </div>

              <div
                ref={mobileRef}
                className="hidden sm:block absolute -bottom-10 -left-8 z-10"
              >
                <MobileStorefrontFrame
                  brandTitle="Kanso Mobile"
                  tag="RESPONSIVE PDP"
                  accentColor="#A65D48"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
