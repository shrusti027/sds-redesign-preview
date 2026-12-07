import { Link } from 'react-router-dom'
import { ArrowUpRight } from '@phosphor-icons/react'

interface HomeServicesIntroductionProps {
  totalCount: number
}

/**
 * Concise, single-row editorial introduction for the Homepage Services Showcase.
 */
export function HomeServicesIntroduction({
  totalCount,
}: HomeServicesIntroductionProps) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-8 border-b border-[#C8BBA6]">
      <div className="space-y-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8C7964]">
          01 / SERVICES
        </span>
        <h2 className="font-display text-3xl sm:text-4xl xl:text-[2.75rem] font-medium leading-[1.06] tracking-[-0.025em] text-[#30332D]">
          Creative commerce, built <span className="text-[#A65D48]">end to end.</span>
        </h2>
      </div>

      <div className="flex flex-col sm:flex-row lg:flex-col sm:items-center lg:items-end justify-between gap-2 lg:text-right shrink-0">
        <p className="text-sm sm:text-base text-[#30332D]/80 whitespace-nowrap">
          Design, development and growth for ambitious Shopify brands.
        </p>
        <Link
          to="/services"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#30332D] hover:text-[#A65D48] transition-colors"
        >
          <span>EXPLORE ALL {totalCount} SERVICES</span>
          <ArrowUpRight size={13} />
        </Link>
      </div>
    </div>
  )
}
