import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { cn } from '../../lib/utils'

const STAGES = [
  {
    index: '01',
    title: 'Discover',
    short: 'Define the brand, audience and project scope.',
    details: [
      'Brand positioning',
      'UX audit',
      'Catalogue structure',
      'Project roadmap',
    ],
  },
  {
    index: '02',
    title: 'Design',
    short: 'Shape the storefront experience and visual system.',
    details: [
      'Figma design system',
      'Desktop & mobile layouts',
      'Motion & interaction spec',
    ],
  },
  {
    index: '03',
    title: 'Build',
    short: 'Develop the Shopify experience and integrations.',
    details: [
      'Custom Liquid & JS architecture',
      'Merchant-editable sections',
      'App & API integration',
    ],
  },
  {
    index: '04',
    title: 'Launch',
    short: 'Test, optimise and prepare for launch.',
    details: [
      'Cross-device QA checklist',
      'SEO & redirect verification',
      'Launch & post-launch support',
    ],
  },
]

const SDS_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/**
 * Compact, interactive horizontal process timeline (vertical stepper on mobile).
 * Replaces the 4 large cards with an editorial progress indicator.
 */
export function InteractiveProcessTimeline() {
  const [activeIdx, setActiveIdx] = useState(0)
  const activeStage = STAGES[activeIdx]
  const progressPct = (activeIdx / (STAGES.length - 1)) * 100

  return (
    <section className="py-16 sm:py-20 border-t border-[#C8BBA6]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8C7964]">
              04 / PROCESS
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#30332D]">
              How we work.
            </h2>
          </div>
          <p className="font-mono text-[11px] text-[#8C7964] uppercase tracking-[0.14em]">
            01 Discover → 02 Design → 03 Build → 04 Launch
          </p>
        </div>

        {/* Desktop Horizontal Connecting Timeline */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-[11px] left-0 right-0 h-px bg-[#C8BBA6]"
          >
            <motion.div
              className="h-[1.5px] bg-[#A65D48] origin-left"
              initial={false}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.45, ease: SDS_EASE }}
            />
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8 relative"
            role="tablist"
            aria-label="Process stages"
          >
            {STAGES.map((stage, idx) => {
              const isActive = idx === activeIdx
              const isPassed = idx < activeIdx
              return (
                <button
                  key={stage.index}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={cn(
                    'text-left group focus-visible:outline-none md:pt-0 pl-6 md:pl-0 border-l md:border-l-0 transition-colors',
                    isActive
                      ? 'border-[#A65D48]'
                      : 'border-[#C8BBA6]'
                  )}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span
                      className={cn(
                        'w-5.5 h-5.5 rounded-full flex items-center justify-center font-mono text-[10px] border transition-colors',
                        isActive
                          ? 'bg-[#A65D48] border-[#A65D48] text-[#F2EEE4]'
                          : isPassed
                            ? 'bg-[#30332D] border-[#30332D] text-[#F2EEE4]'
                            : 'bg-[#F2EEE4] border-[#C8BBA6] text-[#8C7964] group-hover:border-[#30332D]'
                      )}
                    >
                      {stage.index}
                    </span>
                    <span
                      className={cn(
                        'font-mono text-[10px] uppercase tracking-[0.14em]',
                        isActive ? 'text-[#A65D48]' : 'text-[#8C7964]'
                      )}
                    >
                      {isActive ? 'ACTIVE' : 'STAGE'}
                    </span>
                  </div>

                  <h3
                    className={cn(
                      'font-display text-xl sm:text-2xl font-medium tracking-tight transition-colors',
                      isActive
                        ? 'text-[#30332D]'
                        : 'text-[#30332D]/65 group-hover:text-[#30332D]'
                    )}
                  >
                    {stage.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#30332D]/75 leading-relaxed">
                    {stage.short}
                  </p>
                </button>
              )
            })}
          </div>
        </div>

        {/* Compact Active Stage Strip */}
        <div className="border-t border-b border-[#C8BBA6] py-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.index}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: SDS_EASE }}
              className="flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A65D48]">
                ACTIVE STAGE — {activeStage.index} / {activeStage.title.toUpperCase()}
              </span>
              <p className="font-mono text-xs sm:text-sm text-[#30332D]">
                {activeStage.details.join(' · ')}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
