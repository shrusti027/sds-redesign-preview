import { useState } from 'react'

/**
 * Restrained interactive architecture chart (inspired by Bklit UI) strictly scoped
 * to technical Insights articles rather than marketing hero pages.
 * Uses illustrative architectural comparisons rather than fabricated client claims.
 */
export function ArchitectureChart() {
  const [mode, setMode] = useState<'native' | 'stacked'>('native')

  const data =
    mode === 'native'
      ? [
          { label: 'Core Theme CSS', units: 18, note: 'Single design-token stylesheet' },
          { label: 'Native Cart & Swatches', units: 22, note: 'Inline Liquid + vanilla ES' },
          { label: 'Media & Variant Payload', units: 30, note: 'Responsive WebP / AVIF' },
          { label: 'Analytics Hook', units: 12, note: 'Deferred consent-aware listener' },
        ]
      : [
          { label: 'Core Theme CSS', units: 28, note: 'Unpruned template styles' },
          { label: '3rd-Party Cart & Badge Apps', units: 68, note: 'External JS + style overrides' },
          { label: 'Review & Popup Bundles', units: 54, note: 'Main-thread hydration scripts' },
          { label: 'Multiple Pixel Wrappers', units: 42, note: 'Blocking network waterfalls' },
        ]

  return (
    <div className="my-8 p-6 sm:p-8 rounded-2xl border border-[#C8BBA6] bg-[#E7DFD1]/70 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A65D48]">
            Illustrative Architecture Model
          </span>
          <h3 className="font-display text-lg font-medium text-[#30332D] mt-1">
            Relative Script &amp; Style Contention by Stack Approach
          </h3>
        </div>

        <div className="inline-flex p-1 rounded-full bg-[#DDD3C2] border border-[#C8BBA6]">
          <button
            type="button"
            onClick={() => setMode('native')}
            className={`px-3 py-1 rounded-full font-mono text-[11px] transition-colors ${
              mode === 'native'
                ? 'bg-[#30332D] text-[#F2EEE4]'
                : 'text-[#30332D]/75 hover:text-[#30332D]'
            }`}
          >
            Native OS 2.0
          </button>
          <button
            type="button"
            onClick={() => setMode('stacked')}
            className={`px-3 py-1 rounded-full font-mono text-[11px] transition-colors ${
              mode === 'stacked'
                ? 'bg-[#A65D48] text-[#F2EEE4]'
                : 'text-[#30332D]/75 hover:text-[#30332D]'
            }`}
          >
            Stacked App Widgets
          </button>
        </div>
      </div>

      <div className="space-y-3.5">
        {data.map((row) => (
          <div key={row.label} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-[#30332D]">{row.label}</span>
              <span className="font-mono text-[11px] text-[#8C7964]">{row.note}</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-[#F2EEE4] border border-[#C8BBA6]/60 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  width: `${row.units}%`,
                  backgroundColor: mode === 'native' ? '#777C61' : '#A65D48',
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <p className="font-mono text-[11px] text-[#8C7964]">
        Note: Illustrative architectural diagram showing relative dependency layers, not a store-specific benchmark or Lighthouse guarantee.
      </p>
    </div>
  )
}
