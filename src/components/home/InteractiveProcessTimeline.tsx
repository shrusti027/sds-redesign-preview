import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { cn } from '../../lib/utils'

const STAGES = [
  {
    index: '01',
    title: 'Discover',
    short: 'Define brand, audience and scope.',
    details: ['Brand positioning', 'UX audit', 'Catalogue structure', 'Roadmap'],
  },
  {
    index: '02',
    title: 'Visualise',
    short: 'Establish art direction and 3D/editorial mood.',
    details: ['Visual direction', 'Type & material tokens', 'Storefront concept'],
  },
  {
    index: '03',
    title: 'Design',
    short: 'Shape responsive desktop and mobile systems.',
    details: ['Figma design system', 'PDP & collection UX', 'Motion spec'],
  },
  {
    index: '04',
    title: 'Develop',
    short: 'Build modular Shopify Liquid and integrations.',
    details: ['Custom OS 2.0 theme', 'Merchant-editable sections', 'APIs & Flow'],
  },
  {
    index: '05',
    title: 'Launch',
    short: 'Verify, optimise and hand over cleanly.',
    details: ['Cross-device QA', 'SEO & 301 parity', 'Post-launch support'],
  },
]

const SDS_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/**
 * Dimensional folded-ribbon process infographic (01 Discover -> 05 Launch).
 */
export function InteractiveProcessTimeline() {
  const [activeIdx, setActiveIdx] = useState(0)
  const activeStage = STAGES[activeIdx]

  return (
    <section className="py-16 sm:py-24 border-t border-[#C8BBA6]/80 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] sds-engraved">
              04 / PROCESS
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#30332D]">
              From <span className="text-[#A65D48]">vision</span> to living storefront.
            </h2>
          </div>
          <p className="font-mono text-[11px] text-[#8C7964] uppercase tracking-[0.14em]">
            01 Discover → 05 Launch
          </p>
        </div>

        {/* Dimensional Folded Ribbon SVG */}
        <div className="hidden md:block relative py-4" aria-hidden="true">
          <svg viewBox="0 0 1000 110" className="w-full h-24 overflow-visible" fill="none">
            {/* Recessed base shadow ribbon */}
            <path
              d="M 20 72 L 220 26 L 420 78 L 620 24 L 820 74 L 980 34"
              stroke="#DDD3C2"
              strokeWidth="16"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Active terracotta progress ribbon */}
            <motion.path
              d="M 20 72 L 220 26 L 420 78 L 620 24 L 820 74 L 980 34"
              stroke="#A65D48"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0.2 }}
              animate={{ pathLength: (activeIdx + 1) / STAGES.length }}
              transition={{ duration: 0.55, ease: SDS_EASE }}
            />
          </svg>
        </div>

        {/* 5-Stage Interactive Selector */}
        <div
          className="grid grid-cols-1 md:grid-cols-5 gap-5 md:gap-6"
          role="tablist"
          aria-label="Process stages"
        >
          {STAGES.map((stage, idx) => {
            const isActive = idx === activeIdx
            const isRaised = idx % 2 === 1
            return (
              <button
                key={stage.index}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIdx(idx)}
                onMouseEnter={() => setActiveIdx(idx)}
                className={cn(
                  'text-left group pl-5 md:pl-0 border-l md:border-l-0 transition-all',
                  isActive ? 'border-[#A65D48]' : 'border-[#C8BBA6]',
                  isRaised ? 'md:-translate-y-2' : 'md:translate-y-1'
                )}
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <span
                    className={cn(
                      'w-6 h-6 rounded-full flex items-center justify-center font-mono text-[10px] border transition-colors',
                      isActive
                        ? 'bg-[#A65D48] border-[#A65D48] text-[#F2EEE4]'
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
                    'font-display text-xl font-medium tracking-tight transition-colors',
                    isActive
                      ? 'text-[#30332D]'
                      : 'text-[#30332D]/60 group-hover:text-[#30332D]'
                  )}
                >
                  {stage.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#30332D]/75 leading-relaxed">
                  {stage.short}
                </p>
              </button>
            )
          })}
        </div>

        {/* Active Stage Strip */}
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
