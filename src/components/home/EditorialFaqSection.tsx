import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Plus } from '@phosphor-icons/react'
import { cn } from '../../lib/utils'

interface FaqEntry {
  index: string
  question: string
  answer: string
}

const EDITORIAL_FAQS: FaqEntry[] = [
  {
    index: '01',
    question: 'What exactly do I receive in the complimentary 24-hour First Look?',
    answer:
      'You receive a responsive homepage design preview tailored around your brand—hosted live on Vercel alongside direct access to the Figma design file.',
  },
  {
    index: '02',
    question: 'Is the homepage preview responsive on desktop and mobile?',
    answer:
      'Yes. Every First Look preview is designed for both desktop and mobile viewports so you can evaluate typography, spacing and product framing across devices.',
  },
  {
    index: '03',
    question: 'Will I receive the live preview and Figma design file?',
    answer:
      'Yes. Once brand inputs and eligibility are confirmed and the 24-hour window starts, we deliver both the hosted Vercel preview link and Figma file access.',
  },
  {
    index: '04',
    question: 'Can you redesign or customise my existing Shopify store?',
    answer:
      'Yes. We refine and extend existing Shopify themes—improving product and collection templates, adding custom Liquid sections, and cleaning up storefront UX.',
  },
  {
    index: '05',
    question: 'Can you build a completely custom Shopify theme?',
    answer:
      'Yes. We architect bespoke Online Store 2.0 themes from approved Figma designs using clean, modular Liquid, CSS and JavaScript that merchants can edit directly.',
  },
  {
    index: '06',
    question: 'Can you migrate my store from WooCommerce or another platform?',
    answer:
      'Yes. We handle structured migrations from WooCommerce, Magento, Squarespace, Webflow and other platforms with product/customer data mapping and SEO-preserving 301 redirects.',
  },
  {
    index: '07',
    question: 'Can you integrate APIs, ERP systems and third-party tools?',
    answer:
      'Yes. We connect Shopify with ERPs, CRMs, warehouse/inventory systems, webhooks and Shopify Flow automations, scoped accurately around your Shopify plan and API limits.',
  },
  {
    index: '08',
    question: 'Do you also provide branding, logo and packaging design?',
    answer:
      'Yes. Our studio handles brand identity, custom logos, typography systems, packaging concepts, labels and 3D product presentation alongside storefront builds.',
  },
  {
    index: '09',
    question: 'How are project scope, pricing and timelines decided?',
    answer:
      'After reviewing your store, catalogue complexity and technical requirements, we provide a clear written scope, milestone timeline and transparent pricing breakdown.',
  },
  {
    index: '10',
    question: 'Do you provide support after the store launches?',
    answer:
      'Yes. We offer ongoing Shopify maintenance, theme updates, merchandising support and new feature sprints after your store goes live.',
  },
]

const SDS_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/**
 * Full-width editorial FAQ experience.
 * Opens on hover on desktop and supports click/tap to pin open.
 */
export function EditorialFaqSection() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  const [pinnedIdx, setPinnedIdx] = useState<number | null>(0)

  const activeIdx = hoveredIdx !== null ? hoveredIdx : pinnedIdx

  const handleTogglePin = (idx: number) => {
    setPinnedIdx((prev) => (prev === idx ? null : idx))
  }

  return (
    <section className="py-20 sm:py-28 border-t border-[#C8BBA6]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        <header className="space-y-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8C7964]">
            06 / QUESTIONS &amp; ANSWERS
          </span>
          <h2 className="font-display text-4xl sm:text-6xl font-medium tracking-[-0.03em] text-[#30332D]">
            Good to know.
          </h2>
        </header>

        <div className="divide-y divide-[#C8BBA6] border-y border-[#C8BBA6]">
          {EDITORIAL_FAQS.map((faq, idx) => {
            const isOpen = activeIdx === idx
            const isPinned = pinnedIdx === idx
            return (
              <div
                key={faq.index}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`editorial-faq-${faq.index}`}
                  onClick={() => handleTogglePin(idx)}
                  className="w-full py-5 sm:py-6 flex items-center justify-between gap-6 text-left group"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span
                      className={cn(
                        'font-mono text-xs transition-colors shrink-0',
                        isOpen ? 'text-[#A65D48]' : 'text-[#8C7964]'
                      )}
                    >
                      {faq.index}
                    </span>
                    <span
                      className={cn(
                        'font-display text-lg sm:text-[20px] font-medium tracking-tight transition-colors',
                        isOpen
                          ? 'text-[#30332D]'
                          : 'text-[#30332D]/85 group-hover:text-[#30332D]'
                      )}
                    >
                      {faq.question}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    {isPinned && (
                      <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-[#A65D48]" />
                    )}
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3, ease: SDS_EASE }}
                      className="w-8 h-8 rounded-full border border-[#C8BBA6] flex items-center justify-center text-[#30332D]"
                    >
                      <Plus size={14} />
                    </motion.span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`editorial-faq-${faq.index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.36, ease: SDS_EASE }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pl-8 sm:pl-12 pr-8 text-sm sm:text-base text-[#30332D]/80 leading-relaxed max-w-3xl">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
