import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowUpRight } from '@phosphor-icons/react'
import { SERVICE_FAMILIES, TOTAL_SERVICE_COUNT } from '../../data/services'
import { HomeServicesIntroduction } from './HomeServicesIntroduction'
import { ServiceStamp } from './ServiceStamps'
import { ServiceArchitecture3D } from './ServiceArchitecture3D'
import { cn } from '../../lib/utils'

const FAMILY_EDITORIAL_META: Record<
  string,
  { navLabel: string; displayTitle: [string, string] }
> = {
  A: { navLabel: 'Shopify', displayTitle: ['Shopify &', 'Commerce'] },
  B: { navLabel: 'Custom Development', displayTitle: ['Built Beyond', 'Templates'] },
  C: { navLabel: 'Performance', displayTitle: ['Designed', 'to Perform'] },
  D: { navLabel: 'Branding', displayTitle: ['Identity With', 'Character'] },
  E: { navLabel: 'Migration', displayTitle: ['Move Without', 'Losing Direction'] },
  F: { navLabel: 'AI & Automation', displayTitle: ['Commerce', 'That Connects'] },
}

const SDS_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/**
 * Oversized editorial service-family navigation and negative-space architectural showcase.
 * Preserves all 6 families and 53 capabilities from SERVICE_FAMILIES.
 */
export function HomeServicesShowcase() {
  const [activeIdx, setActiveIdx] = useState(0)
  const family = SERVICE_FAMILIES[activeIdx]
  const meta = FAMILY_EDITORIAL_META[family.code]

  return (
    <section className="py-16 sm:py-24 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        <HomeServicesIntroduction totalCount={TOTAL_SERVICE_COUNT} />

        {/* Oversized Editorial Category Selector (17–21px, no technical tabs/borders) */}
        <nav
          aria-label="Service families"
          className="overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          <div
            role="tablist"
            className="flex items-baseline gap-6 sm:gap-9 min-w-max"
          >
            {SERVICE_FAMILIES.map((fam, idx) => {
              const active = idx === activeIdx
              const label = FAMILY_EDITORIAL_META[fam.code].navLabel
              return (
                <button
                  key={fam.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIdx(idx)}
                  className={cn(
                    'relative pb-2.5 font-display text-[17px] sm:text-[20px] tracking-tight transition-colors whitespace-nowrap flex items-baseline gap-1.5',
                    active
                      ? 'text-[#30332D] font-semibold'
                      : 'text-[#30332D]/45 hover:text-[#30332D]/85 font-normal'
                  )}
                >
                  <span>{label}</span>
                  <span
                    className={cn(
                      'font-mono text-[10px]',
                      active ? 'text-[#A65D48]' : 'text-[#8C7964]/70'
                    )}
                  >
                    {fam.offerings.length}
                  </span>
                  {active && (
                    <motion.span
                      layoutId="sds-editorial-family-marker"
                      transition={{ duration: 0.35, ease: SDS_EASE }}
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#A65D48]"
                    />
                  )}
                </button>
              )
            })}
          </div>
        </nav>

        {/* Negative-Space Architectural Showcase */}
        <div className="relative min-h-[420px] sm:min-h-[460px] flex flex-col justify-between py-6 sm:py-10">
          {/* Partially hidden 3D architectural structure emerging from the right edge */}
          <div
            aria-hidden="true"
            className="absolute -right-12 sm:-right-16 top-0 bottom-0 w-72 sm:w-[440px] lg:w-[520px] opacity-85 pointer-events-none"
          >
            <ServiceArchitecture3D code={family.code} />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={family.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.38, ease: SDS_EASE }}
              className="relative z-10 space-y-10"
            >
              {/* Oversized Display Title + Restrained Japanese Print Stamp */}
              <div className="max-w-3xl space-y-5">
                <div className="flex items-center gap-4">
                  <ServiceStamp code={family.code} className="w-8 h-8" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8C7964]">
                    Family {family.code} · {family.offerings.length} capabilities
                  </span>
                </div>

                <h3 className="font-display text-4xl sm:text-6xl lg:text-[4.75rem] font-medium leading-[0.96] tracking-[-0.035em] text-[#30332D]">
                  <span className="block">{meta.displayTitle[0]}</span>
                  <span className="block text-[#A65D48]">
                    {meta.displayTitle[1]}
                  </span>
                </h3>

                <p className="text-base sm:text-lg text-[#30332D]/82 max-w-xl leading-relaxed">
                  {family.summary}
                </p>
              </div>

              {/* Clean Typographic Capability List (All offerings preserved, zero heavy cards) */}
              <div className="pt-6 border-t border-[#C8BBA6]/70 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2.5 max-w-4xl">
                {family.offerings.map((o, i) => (
                  <div
                    key={o.id}
                    className="flex items-baseline gap-2.5 text-sm text-[#30332D]/85"
                  >
                    <span className="font-mono text-[10px] text-[#8C7964]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className={o.featured ? 'font-medium text-[#30332D]' : ''}>
                      {o.name}
                    </span>
                  </div>
                ))}
              </div>

              <div>
                <Link
                  to={`/services#${family.id}`}
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#30332D] hover:text-[#A65D48] underline underline-offset-4 transition-colors"
                >
                  <span>Explore {family.offerings.length} {meta.navLabel} capabilities</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
