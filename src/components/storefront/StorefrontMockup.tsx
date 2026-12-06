import { cn } from '../../lib/utils'

interface StorefrontBrowserFrameProps {
  urlLabel: string
  brandTitle: string
  collectionTag: string
  headline: string
  canvasColor?: string
  surfaceColor?: string
  inkColor?: string
  accentColor?: string
  heroImage?: string
  isConcept?: boolean
  className?: string
}

/**
 * Architectural desktop browser frame representing live storefront design & UX.
 * Keeps digital interfaces as the visual subject per SDS Blueprint Section 05.
 */
export function StorefrontBrowserFrame({
  urlLabel,
  brandTitle,
  collectionTag,
  headline,
  canvasColor = '#F2EEE4',
  surfaceColor = '#E7DFD1',
  inkColor = '#30332D',
  accentColor = '#A65D48',
  heroImage,
  isConcept = false,
  className,
}: StorefrontBrowserFrameProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-[#C8BBA6]/80 overflow-hidden sds-browser-shadow bg-[#F2EEE4]',
        className
      )}
    >
      {/* Minimal browser chrome */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#C8BBA6]/60 bg-[#E7DFD1]/80">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#C8BBA6]" />
          <span className="w-2 h-2 rounded-full bg-[#C8BBA6]" />
          <span className="w-2 h-2 rounded-full bg-[#C8BBA6]" />
        </div>
        <span className="font-mono text-[11px] tracking-wide text-[#8C7964] truncate max-w-[220px]">
          {urlLabel}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-[#8C7964]">
          {isConcept ? 'CONCEPT' : 'LIVE'}
        </span>
      </div>

      {/* Storefront viewport */}
      <div
        className="p-5 sm:p-7 relative"
        style={{ backgroundColor: canvasColor, color: inkColor }}
      >
        <div
          className="flex items-center justify-between pb-4 mb-5 border-b"
          style={{ borderColor: `${inkColor}1A` }}
        >
          <span className="font-display text-sm font-semibold tracking-tight">
            {brandTitle}
          </span>
          <div className="hidden sm:flex items-center gap-4 font-mono text-[10px] uppercase tracking-widest opacity-70">
            <span>Shop</span>
            <span>Collections</span>
            <span>Journal</span>
            <span>Cart (02)</span>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-4 items-end">
          <div className="col-span-12 sm:col-span-7 space-y-3">
            <span
              className="inline-block font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full"
              style={{
                backgroundColor: `${accentColor}1E`,
                color: accentColor,
              }}
            >
              {collectionTag}
            </span>
            <h4 className="font-display text-xl sm:text-2xl font-medium leading-[1.12] tracking-tight">
              {headline}
            </h4>
            <div className="pt-1 flex items-center gap-3">
              <span
                className="inline-flex items-center px-3.5 py-1.5 rounded-full font-mono text-[11px]"
                style={{ backgroundColor: inkColor, color: canvasColor }}
              >
                Explore Collection
              </span>
              <span className="font-mono text-[11px] opacity-65">OS 2.0</span>
            </div>
          </div>

          <div className="col-span-12 sm:col-span-5">
            {heroImage ? (
              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-black/10">
                <img
                  src={heroImage}
                  alt={brandTitle}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div
                className="aspect-[4/3] rounded-xl p-4 flex flex-col justify-between border"
                style={{
                  backgroundColor: surfaceColor,
                  borderColor: `${inkColor}18`,
                }}
              >
                <div className="flex items-center justify-between font-mono text-[10px] opacity-65">
                  <span>01 / PDP</span>
                  <span>VARIANTS</span>
                </div>
                <div className="space-y-2">
                  <div
                    className="h-12 rounded-lg"
                    style={{ backgroundColor: `${accentColor}26` }}
                  />
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] opacity-75">
                      Swatch Selector
                    </span>
                    <div className="flex gap-1.5">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: inkColor }}
                      />
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: accentColor }}
                      />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#B59A78]" />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

interface MobileStorefrontFrameProps {
  brandTitle: string
  tag?: string
  accentColor?: string
  className?: string
}

/** Tactile mobile storefront mockup card paired with desktop frames. */
export function MobileStorefrontFrame({
  brandTitle,
  tag = 'MOBILE PDP',
  accentColor = '#A65D48',
  className,
}: MobileStorefrontFrameProps) {
  return (
    <div
      className={cn(
        'w-48 sm:w-56 rounded-[26px] border border-[#C8BBA6] bg-[#F2EEE4] p-2.5 sds-clay-shadow',
        className
      )}
    >
      <div className="rounded-[18px] border border-[#C8BBA6]/60 bg-[#FAF7F0] p-3.5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[9px] tracking-widest uppercase text-[#8C7964]">
            {tag}
          </span>
          <span className="w-6 h-1 rounded-full bg-[#C8BBA6]" />
        </div>
        <div className="aspect-[4/3] rounded-xl bg-[#E7DFD1] p-3 flex flex-col justify-between">
          <div className="flex justify-between items-center">
            <span className="font-display text-xs font-semibold text-[#30332D]">
              {brandTitle}
            </span>
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: accentColor }}
            />
          </div>
          <div className="space-y-1.5">
            <div className="h-1.5 w-3/4 rounded bg-[#30332D]/15" />
            <div className="h-1.5 w-1/2 rounded bg-[#30332D]/10" />
          </div>
        </div>
        <div className="space-y-1.5">
          <div className="flex justify-between font-mono text-[10px] text-[#30332D]">
            <span>Format</span>
            <span className="text-[#8C7964]">Responsive</span>
          </div>
          <div className="w-full py-1.5 rounded-full bg-[#30332D] text-[#F2EEE4] text-center font-mono text-[10px]">
            Add to Bag
          </div>
        </div>
      </div>
    </div>
  )
}
