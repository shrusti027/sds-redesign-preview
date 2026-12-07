const MARQUEE_ITEMS = [
  'SHOPIFY DESIGN',
  '×',
  'DEVELOPMENT',
  '×',
  'BRAND & GROWTH',
  '×',
  'THEME ARCHITECTURE',
  '×',
  'API & FLOW AUTOMATION',
  '×',
]

/**
 * Refined, seamless horizontal capability marquee (28–35s linear cycle).
 * Pauses on desktop hover and falls back to a static strip under prefers-reduced-motion.
 */
export function CapabilityMarquee() {
  return (
    <section
      aria-label="Core studio capabilities"
      className="w-full h-[48px] sm:h-[52px] bg-[#F2EEE4] text-[#30332D] border-b border-[#C8BBA6] overflow-hidden flex items-center"
    >
      <div className="sds-marquee-wrap flex-1 min-w-0 overflow-hidden">
        <div className="sds-marquee-track items-center motion-reduce:animate-none">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="flex items-center shrink-0"
            >
              {MARQUEE_ITEMS.map((item, idx) => (
                <span
                  key={`${dup}-${idx}`}
                  className={
                    item === '×'
                      ? 'px-4 sm:px-6 font-mono text-[11px] text-[#A65D48] select-none'
                      : 'font-mono text-[10px] sm:text-[11.5px] uppercase tracking-[0.18em] text-[#30332D] whitespace-nowrap'
                  }
                >
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Quiet fixed right-side descriptor on desktop */}
      <div className="hidden md:flex items-center shrink-0 h-full px-6 border-l border-[#C8BBA6] bg-[#F2EEE4]">
        <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#8C7964] whitespace-nowrap">
          INDEPENDENT SHOPIFY STUDIO
        </span>
      </div>
    </section>
  )
}
