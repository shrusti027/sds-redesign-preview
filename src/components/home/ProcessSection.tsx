import { useEffect, useRef, useState } from 'react'
import { animate, svg } from 'animejs'
import { PROCESS_STEPS } from '../../data/site'
import { EditorialReveal } from '../motion/MotionPrimitives'
import { cn } from '../../lib/utils'

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const el = sectionRef.current
    if (!el || reduced) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          const drawables = svg.createDrawable('.sds-process-line')
          if (drawables.length > 0) {
            animate(drawables, {
              draw: ['0 0', '0 1'],
              duration: 1100,
              ease: 'outCubic',
            })
          }
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const activeStep = PROCESS_STEPS[activeIndex]

  return (
    <section ref={sectionRef} className="py-16 sm:py-24 border-t border-[#C8BBA6]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12">
          <div className="lg:col-span-7 space-y-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8C7964]">
              04 / Process
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.025em] text-[#30332D]">
              A clear, creative and considered process.
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-[#30332D]/78 leading-relaxed">
            Discover → Design → Build → Launch. Every milestone is structured so merchants know what is being designed, built and tested at each step.
          </p>
        </div>

        {/* Anime.js animated SVG progress line (desktop) */}
        <div className="hidden md:block mb-6" aria-hidden="true">
          <svg
            viewBox="0 0 1200 24"
            className="w-full h-6 overflow-visible"
            fill="none"
          >
            <line
              x1="0"
              y1="12"
              x2="1200"
              y2="12"
              stroke="#C8BBA6"
              strokeWidth="1"
            />
            <line
              className="sds-process-line"
              x1="0"
              y1="12"
              x2="1200"
              y2="12"
              stroke="#A65D48"
              strokeWidth="1.75"
            />
            {[0, 400, 800, 1188].map((x, idx) => (
              <circle
                key={x}
                cx={idx === 0 ? 8 : x}
                cy="12"
                r={activeIndex === idx ? 5 : 3.5}
                fill={activeIndex === idx ? '#A65D48' : '#30332D'}
              />
            ))}
          </svg>
        </div>

        {/* Interactive 4-stage grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex
            return (
              <EditorialReveal key={step.index} delay={idx * 0.06}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-expanded={isActive}
                  className={cn(
                    'w-full h-full text-left p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between gap-5',
                    isActive
                      ? 'bg-[#E7DFD1] border-[#30332D]/45'
                      : 'bg-[#FAF7F0]/60 border-[#C8BBA6] hover:bg-[#E7DFD1]/50'
                  )}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-[#A65D48]">
                        {step.index}
                      </span>
                      <span
                        className={cn(
                          'w-2 h-2 rounded-full transition-colors',
                          isActive ? 'bg-[#A65D48]' : 'bg-[#C8BBA6]'
                        )}
                      />
                    </div>
                    <h3 className="font-display text-2xl font-medium tracking-tight text-[#30332D]">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#30332D]/80 leading-relaxed">
                      {step.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#C8BBA6]/60 font-mono text-[10px] uppercase tracking-widest text-[#8C7964]">
                    {isActive ? 'Active Stage' : 'Inspect outputs'}
                  </div>
                </button>
              </EditorialReveal>
            )
          })}
        </div>

        {/* Active stage detail bar */}
        <div className="mt-5 p-6 sm:p-8 rounded-2xl bg-[#30332D] text-[#F2EEE4] grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-7 space-y-1.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B59A78]">
              Stage {activeStep.index} · {activeStep.title}
            </span>
            <p className="text-sm sm:text-base text-[#F2EEE4]/90 leading-relaxed">
              {activeStep.detail}
            </p>
          </div>
          <div className="md:col-span-5 flex flex-wrap gap-2 md:justify-end">
            {activeStep.outputs.map((out) => (
              <span
                key={out}
                className="px-3 py-1.5 rounded-full border border-[#F2EEE4]/20 bg-[#F2EEE4]/8 font-mono text-[11px] text-[#F2EEE4]/90"
              >
                {out}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
