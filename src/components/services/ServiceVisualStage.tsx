import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { animate, svg } from 'animejs'
import { ArrowUpRight, CheckCircle, SlidersHorizontal } from '@phosphor-icons/react'
import type { ServiceFamily, ServiceOffering } from '../../data/services'
import { cn } from '../../lib/utils'

interface ServiceVisualStageProps {
  family: ServiceFamily
  activeOffering: ServiceOffering
  onEnquire: () => void
}

const SDS_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/**
 * Interactive visual canvas paired with the compact 53-service catalogue.
 * Renders architecture mockups, Anime.js node flows, brand/3D staging and guided quiz visuals
 * strictly in the SDS palette so visitors experience capabilities visually instead of reading walls of text.
 */
export function ServiceVisualStage({
  family,
  activeOffering,
  onEnquire,
}: ServiceVisualStageProps) {
  const flowRef = useRef<SVGSVGElement>(null)
  const [quizChoice, setQuizChoice] = useState<'Matte Sand' | 'Forest Ink' | 'Clay'>('Matte Sand')
  const [storeTab, setStoreTab] = useState<'PDP' | 'Cart' | 'B2B'>('PDP')

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !flowRef.current) return
    const drawables = svg.createDrawable(flowRef.current.querySelectorAll('.sds-flow-draw'))
    if (drawables.length > 0) {
      animate(drawables, {
        draw: ['0 0', '0 1'],
        duration: 850,
        ease: 'outCubic',
      })
    }
  }, [family.code, activeOffering.id])

  return (
    <div className="rounded-3xl border border-[#C8BBA6] bg-[#E7DFD1]/70 p-5 sm:p-7 flex flex-col justify-between gap-5 sds-clay-shadow">
      {/* Top Status & Active Offering Pill */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#C8BBA6]">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-[#30332D] text-[#F2EEE4] font-mono text-[10px] uppercase tracking-wider">
            Family {family.code}
          </span>
          <span className="font-mono text-[11px] text-[#8C7964]">
            Interactive Capability Visual
          </span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-[#A65D48]">
          {activeOffering.featured ? 'Core Studio Capability' : 'Specialist Scope'}
        </span>
      </div>

      {/* Visual Interactive Canvas by Family */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${family.code}-${activeOffering.id}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: SDS_EASE }}
          className="rounded-2xl border border-[#C8BBA6] bg-[#F2EEE4] p-4 sm:p-5 min-h-[250px] flex flex-col justify-between"
        >
          {family.code === 'A' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#8C7964]">
                  OS 2.0 Theme Canvas
                </span>
                <div className="flex gap-1 bg-[#E7DFD1] p-0.5 rounded-full border border-[#C8BBA6]">
                  {(['PDP', 'Cart', 'B2B'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setStoreTab(t)}
                      className={cn(
                        'px-2.5 py-0.5 rounded-full font-mono text-[10px] transition-colors',
                        storeTab === t
                          ? 'bg-[#30332D] text-[#F2EEE4]'
                          : 'text-[#8C7964] hover:text-[#30332D]'
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-12 gap-3 items-stretch">
                <div className="col-span-7 rounded-xl bg-[#FAF7F0] border border-[#C8BBA6]/80 p-3.5 flex flex-col justify-between space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xs font-semibold text-[#30332D]">
                      {storeTab === 'PDP'
                        ? 'Product Detail Section'
                        : storeTab === 'Cart'
                          ? 'Native Slide-Out Cart'
                          : 'Wholesale Matrix'}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#777C61]" />
                  </div>
                  <div className="space-y-2">
                    <div className="h-3 w-4/5 rounded bg-[#DDD3C2]" />
                    <div className="h-3 w-3/5 rounded bg-[#E7DFD1]" />
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex gap-1.5">
                      <span className="w-3.5 h-3.5 rounded-full bg-[#30332D]" />
                      <span className="w-3.5 h-3.5 rounded-full bg-[#B59A78]" />
                      <span className="w-3.5 h-3.5 rounded-full bg-[#A65D48]" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#30332D] text-[#F2EEE4] font-mono text-[9px]">
                      {storeTab === 'B2B' ? 'Bulk Add' : 'Add to Bag'}
                    </span>
                  </div>
                </div>

                <div className="col-span-5 rounded-xl bg-[#30332D] p-3.5 text-[#F2EEE4] flex flex-col justify-between">
                  <span className="font-mono text-[9px] text-[#B59A78]">
                    SCHEMA BLOCKS
                  </span>
                  <div className="space-y-1.5">
                    {['Section Layout', 'Media Ratio', 'Color Tokens'].map((b) => (
                      <div
                        key={b}
                        className="px-2 py-1 rounded bg-[#F2EEE4]/10 font-mono text-[9px] flex justify-between"
                      >
                        <span>{b}</span>
                        <span className="text-[#B59A78]">Editable</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {family.code === 'B' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between font-mono text-[10px] text-[#8C7964]">
                <span>SYSTEM ARCHITECTURE</span>
                <span className="text-[#777C61]">WEBHOOK + API SYNC</span>
              </div>
              <svg ref={flowRef} viewBox="0 0 420 130" className="w-full h-32" fill="none">
                <rect x="8" y="34" width="110" height="60" rx="12" fill="#30332D" />
                <text x="63" y="61" textAnchor="middle" fill="#F2EEE4" fontSize="10" fontFamily="monospace">
                  SHOPIFY
                </text>
                <text x="63" y="76" textAnchor="middle" fill="#B59A78" fontSize="8" fontFamily="monospace">
                  Storefront / Admin
                </text>

                <path
                  d="M118 64 C150 64, 152 36, 184 36"
                  stroke="#A65D48"
                  strokeWidth="1.75"
                  className="sds-flow-draw"
                />
                <path
                  d="M118 64 C150 64, 152 94, 184 94"
                  stroke="#777C61"
                  strokeWidth="1.75"
                  className="sds-flow-draw"
                />

                <rect x="184" y="14" width="102" height="44" rx="10" fill="#E7DFD1" stroke="#C8BBA6" />
                <text x="235" y="40" textAnchor="middle" fill="#30332D" fontSize="9.5" fontFamily="monospace">
                  FLOW / WEBHOOKS
                </text>

                <rect x="184" y="72" width="102" height="44" rx="10" fill="#E7DFD1" stroke="#C8BBA6" />
                <text x="235" y="98" textAnchor="middle" fill="#30332D" fontSize="9.5" fontFamily="monospace">
                  HEADLESS / APP
                </text>

                <path
                  d="M286 36 C316 36, 316 64, 332 64"
                  stroke="#A65D48"
                  strokeWidth="1.5"
                  className="sds-flow-draw"
                />
                <path
                  d="M286 94 C316 94, 316 64, 332 64"
                  stroke="#777C61"
                  strokeWidth="1.5"
                  className="sds-flow-draw"
                />

                <rect x="332" y="34" width="80" height="60" rx="12" fill="#FAF7F0" stroke="#30332D" />
                <text x="372" y="61" textAnchor="middle" fill="#30332D" fontSize="9.5" fontFamily="monospace">
                  ERP / CRM
                </text>
                <text x="372" y="75" textAnchor="middle" fill="#8C7964" fontSize="8" fontFamily="monospace">
                  Inventory Sync
                </text>
              </svg>
              <div className="flex flex-wrap gap-1.5">
                {['Admin API', 'Storefront GraphQL', 'Event Webhooks', 'Permission Controls'].map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full bg-[#E7DFD1] font-mono text-[10px] text-[#30332D]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {family.code === 'C' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between font-mono text-[10px] text-[#8C7964]">
                <span>PERFORMANCE &amp; DISCOVERY AUDIT</span>
                <span className="text-[#A65D48]">ILLUSTRATIVE MODEL</span>
              </div>
              <div className="space-y-3">
                {[
                  { label: 'Critical Render & Asset Discipline', pct: 86, color: '#777C61' },
                  { label: 'Structured Schema & Crawl Clarity', pct: 92, color: '#30332D' },
                  { label: 'Checkout & Mobile Thumb Ergonomics', pct: 88, color: '#B59A78' },
                ].map((bar) => (
                  <div key={bar.label} className="space-y-1">
                    <div className="flex justify-between text-xs text-[#30332D]">
                      <span>{bar.label}</span>
                      <span className="font-mono text-[10px] text-[#8C7964]">Audit Target</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#E7DFD1] overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${bar.pct}%` }}
                        transition={{ duration: 0.7, ease: SDS_EASE }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: bar.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="font-mono text-[10px] text-[#8C7964]">
                Structured diagnostics without unsupported ranking or score guarantees.
              </p>
            </div>
          )}

          {family.code === 'D' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between font-mono text-[10px] text-[#8C7964]">
                <span>BRAND, PACKAGING &amp; 3D STAGING</span>
                <span className="text-[#A65D48]">TACTILE MATERIALITY</span>
              </div>
              <div className="grid grid-cols-12 gap-3 items-center">
                <div className="col-span-7 rounded-xl bg-[#30332D] p-4 text-[#F2EEE4] space-y-3">
                  <span className="font-mono text-[9px] text-[#B59A78] uppercase tracking-widest">
                    Identity &amp; Packaging Specimen
                  </span>
                  <p className="font-display text-2xl tracking-tight">
                    GT America / Aeonik
                  </p>
                  <div className="flex gap-2">
                    {['#F2EEE4', '#DDD3C2', '#B59A78', '#A65D48', '#777C61'].map((hex) => (
                      <span
                        key={hex}
                        className="w-5 h-5 rounded-full border border-white/20"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>
                <div className="col-span-5 aspect-square rounded-xl bg-[#E7DFD1] border border-[#C8BBA6] flex flex-col items-center justify-center p-3">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                    className="w-16 h-16 rounded-full border-[7px] border-[#B59A78] flex items-center justify-center"
                  >
                    <span className="w-4 h-4 rounded-full bg-[#A65D48]" />
                  </motion.div>
                  <span className="mt-2 font-mono text-[9px] text-[#8C7964]">
                    360° PRODUCT VIEW
                  </span>
                </div>
              </div>
            </div>
          )}

          {family.code === 'E' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between font-mono text-[10px] text-[#8C7964]">
                <span>PLATFORM MIGRATION &amp; QA PIPELINE</span>
                <span className="text-[#777C61]">SEO-SAFE REDIRECTS</span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { step: '01', title: 'Legacy Export', sub: 'Woo / Magento / Webflow' },
                  { step: '02', title: '301 Map & QA', sub: 'Metafields + URLs' },
                  { step: '03', title: 'Shopify Launch', sub: 'Cross-device sign-off' },
                ].map((stage, i) => (
                  <div
                    key={stage.step}
                    className={cn(
                      'rounded-xl p-3 border space-y-1',
                      i === 2
                        ? 'bg-[#30332D] text-[#F2EEE4] border-[#30332D]'
                        : 'bg-[#FAF7F0] text-[#30332D] border-[#C8BBA6]'
                    )}
                  >
                    <span className="font-mono text-[10px] text-[#A65D48]">
                      {stage.step}
                    </span>
                    <p className="font-display text-xs font-medium">{stage.title}</p>
                    <p className="font-mono text-[9px] opacity-70">{stage.sub}</p>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2 font-mono text-[10px] text-[#30332D]">
                <CheckCircle size={14} weight="fill" className="text-[#777C61]" />
                <span>Redirect parity, responsive checks &amp; ongoing store stewardship</span>
              </div>
            </div>
          )}

          {family.code === 'F' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between font-mono text-[10px] text-[#8C7964]">
                <span>INTERACTIVE GUIDED DISCOVERY</span>
                <span className="flex items-center gap-1 text-[#A65D48]">
                  <SlidersHorizontal size={12} /> LIVE QUIZ PREVIEW
                </span>
              </div>
              <div className="rounded-xl bg-[#FAF7F0] border border-[#C8BBA6] p-3.5 space-y-3">
                <p className="font-display text-xs font-medium text-[#30332D]">
                  Select finish preference to preview guided product match:
                </p>
                <div className="flex flex-wrap gap-2">
                  {(['Matte Sand', 'Forest Ink', 'Clay'] as const).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setQuizChoice(opt)}
                      className={cn(
                        'px-3 py-1 rounded-full font-mono text-[10px] border transition-colors',
                        quizChoice === opt
                          ? 'bg-[#30332D] text-[#F2EEE4] border-[#30332D]'
                          : 'bg-[#E7DFD1] text-[#30332D] border-[#C8BBA6]'
                      )}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                <div className="pt-2 border-t border-[#C8BBA6]/60 flex items-center justify-between text-xs">
                  <span className="text-[#8C7964]">Recommended bundle:</span>
                  <span className="font-mono text-[11px] text-[#A65D48]">
                    {quizChoice} Starter Set + Native Cart Tier
                  </span>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Active Offering Concise Summary */}
      <div className="space-y-3">
        <div className="space-y-1">
          <h3 className="font-display text-xl sm:text-2xl font-medium tracking-tight text-[#30332D]">
            {activeOffering.name}
          </h3>
          <p className="text-sm text-[#30332D]/82 leading-relaxed">
            {activeOffering.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={onEnquire}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#30332D] text-[#F2EEE4] font-mono text-xs hover:bg-[#A65D48] active:scale-[0.98] transition-all"
          >
            <span>Scope {activeOffering.name}</span>
            <ArrowUpRight size={14} />
          </button>
          <span className="font-mono text-[10px] text-[#8C7964]">
            Scoped to Shopify plan &amp; API requirements
          </span>
        </div>
      </div>
    </div>
  )
}
