import { useState } from 'react'
import { motion } from 'motion/react'
import { MaskedLineReveal } from '../motion/MotionPrimitives'
import { cn } from '../../lib/utils'

const PRINCIPLES = [
  {
    index: '01',
    title: 'Clarity over noise',
    summary: 'Every interaction should help customers understand and choose.',
  },
  {
    index: '02',
    title: 'Design meets engineering',
    summary: 'Visual ambition must work in the real storefront.',
  },
  {
    index: '03',
    title: 'Built to evolve',
    summary: 'Create flexible systems that grow with the business.',
  },
]

const SDS_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/**
 * Concise editorial manifesto section replacing the long studio block.
 */
export function StudioPointOfView() {
  const [activeIdx, setActiveIdx] = useState(0)

  return (
    <section className="py-16 sm:py-24 border-t border-[#C8BBA6]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left: Oversized Display Statement & Sequential Principles */}
        <div className="lg:col-span-7 space-y-10">
          <div className="space-y-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8C7964]">
              05 / STUDIO POINT OF VIEW
            </span>
            <MaskedLineReveal>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-medium leading-[1.02] tracking-[-0.03em] text-[#30332D]">
                DESIGN WITH <span className="text-[#A65D48]">INTENT.</span>
                <br />
                BUILD WITH PRECISION.
              </h2>
            </MaskedLineReveal>
            <p className="text-base sm:text-lg text-[#30332D]/80 max-w-xl leading-relaxed">
              We bring brand, experience and technology together to create better commerce.
            </p>
          </div>

          {/* 3 Compact Typographic Principles */}
          <div className="divide-y divide-[#C8BBA6] border-y border-[#C8BBA6]">
            {PRINCIPLES.map((p, idx) => {
              const active = idx === activeIdx
              return (
                <button
                  key={p.index}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className="w-full py-4 text-left flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 group"
                >
                  <div className="flex items-baseline gap-3">
                    <span
                      className={cn(
                        'font-mono text-xs transition-colors',
                        active ? 'text-[#A65D48]' : 'text-[#8C7964]'
                      )}
                    >
                      {p.index}
                    </span>
                    <span
                      className={cn(
                        'font-display text-lg sm:text-xl font-medium transition-colors',
                        active
                          ? 'text-[#30332D]'
                          : 'text-[#30332D]/65 group-hover:text-[#30332D]'
                      )}
                    >
                      {p.title}
                    </span>
                  </div>
                  <span className="text-sm text-[#30332D]/78 sm:text-right">
                    {p.summary}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Right: Restrained Architectural Digital Object */}
        <div className="lg:col-span-5 flex items-center justify-center">
          <div className="relative w-full max-w-sm aspect-square flex items-center justify-center">
            <svg
              viewBox="0 0 320 320"
              className="w-full h-full"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="160"
                cy="160"
                r="134"
                stroke="#C8BBA6"
                strokeWidth="1"
              />
              <motion.circle
                cx="160"
                cy="160"
                r="96"
                stroke="#B59A78"
                strokeWidth="1.5"
                strokeDasharray="12 8"
                animate={{ rotate: activeIdx * 45 }}
                transition={{ duration: 0.7, ease: SDS_EASE }}
                style={{ transformOrigin: '160px 160px' }}
              />
              <rect
                x="96"
                y="96"
                width="128"
                height="128"
                stroke="#30332D"
                strokeWidth="1.25"
              />
            </svg>

            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: SDS_EASE }}
              className="absolute inset-0 flex flex-col items-center justify-center text-center px-12"
            >
              <span className="w-2.5 h-2.5 bg-[#A65D48] mb-3" />
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8C7964]">
                PRINCIPLE {PRINCIPLES[activeIdx].index}
              </span>
              <p className="font-display text-lg font-medium text-[#30332D] mt-1">
                {PRINCIPLES[activeIdx].title}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
