import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, PlayCircle } from '@phosphor-icons/react'
import type { ExtractedWorkItem } from '../../data/workExtracted'
import { cn } from '../../lib/utils'

interface WorkBrowserCardProps {
  item: ExtractedWorkItem
  variant?: 'grid' | 'spotlight'
  onQuickInspect?: (item: ExtractedWorkItem) => void
}

const SDS_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/**
 * Architectural Shoji-framed storefront preview card.
 * Enforces strict row alignment via uniform media aspect ratio and fixed metadata slots.
 */
export function WorkBrowserCard({
  item,
  variant = 'grid',
  onQuickInspect,
}: WorkBrowserCardProps) {
  const [hovered, setHovered] = useState(false)
  const prefersReduced = useReducedMotion()

  const domain = item.liveUrl
    ? item.liveUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
    : `${item.slug}.myshopify.com`

  const showAnimatedClip = hovered && item.hasClip && item.clipUrl && !prefersReduced

  if (variant === 'spotlight') {
    return (
      <motion.article
        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: SDS_EASE }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="group border border-[#C8BBA6] bg-[#E7DFD1]/55 grid grid-cols-1 lg:grid-cols-12 overflow-hidden sds-clay-shadow"
      >
        {/* Left: Framed Storefront Browser (7 cols) */}
        <div className="lg:col-span-7 p-4 sm:p-6 bg-[#FAF7F0] border-b lg:border-b-0 lg:border-r border-[#C8BBA6]">
          <div className="border border-[#C8BBA6] bg-[#F2EEE4] overflow-hidden">
            <div className="flex items-center justify-between px-3.5 py-2 bg-[#E7DFD1] border-b border-[#C8BBA6]">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#C8BBA6]" />
                <span className="w-2 h-2 rounded-full bg-[#C8BBA6]" />
                <span className="w-2 h-2 rounded-full bg-[#C8BBA6]" />
              </div>
              <span className="font-mono text-[10px] text-[#8C7964] truncate max-w-[240px]">
                {domain}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-widest text-[#777C61]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#777C61]" />
                {showAnimatedClip ? 'MOTION CLIP' : item.hasClip ? 'HOVER CLIP' : 'LIVE'}
              </span>
            </div>

            <Link
              to={`/work/${item.slug}`}
              className="block aspect-[16/10] overflow-hidden bg-[#DDD3C2] relative"
            >
              <img
                src={showAnimatedClip ? item.clipUrl : item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
              />
            </Link>
          </div>
        </div>

        {/* Right: Japanese Editorial Ma Space & Vertical Index Rail (5 cols) */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-8 relative bg-[#F2EEE4]">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-[#A65D48] inline-block" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8C7964]">
                  {item.index} · FEATURED ARCHIVE
                </span>
              </div>
              <span className="inline-block px-2.5 py-0.5 bg-[#E7DFD1] border border-[#C8BBA6] font-mono text-[10px] text-[#30332D]">
                {item.category}
              </span>
            </div>

            {/* Subtle Tategaki vertical axis label */}
            <span
              aria-hidden="true"
              className="hidden sm:block font-mono text-[9px] uppercase tracking-[0.22em] text-[#8C7964]/75 [writing-mode:vertical-rl]"
            >
              SDS · STUDIO
            </span>
          </div>

          <div className="space-y-3">
            <Link to={`/work/${item.slug}`} className="block">
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#30332D] group-hover:text-[#A65D48] transition-colors">
                {item.brand}
              </h2>
            </Link>
            <p className="text-sm sm:text-base text-[#30332D]/82 leading-relaxed">
              {item.description}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-2">
              {item.tech.slice(0, 3).map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 bg-[#FAF7F0] border border-[#C8BBA6] font-mono text-[10px] text-[#30332D]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-5 border-t border-[#C8BBA6] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Link
                to={`/work/${item.slug}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#30332D] text-[#F2EEE4] font-mono text-[11px] tracking-wide hover:bg-[#A65D48] transition-colors"
              >
                <span>Case Study</span>
                <ArrowUpRight size={13} />
              </Link>
              {onQuickInspect && (
                <button
                  type="button"
                  onClick={() => onQuickInspect(item)}
                  className="px-3.5 py-2 border border-[#C8BBA6] bg-[#FAF7F0] font-mono text-[11px] text-[#30332D] hover:border-[#30332D] transition-colors"
                >
                  Quick View
                </button>
              )}
            </div>
            <span className="font-mono text-[10px] text-[#777C61]">
              {item.tags[0] ?? 'Showcase'}
            </span>
          </div>
        </div>
      </motion.article>
    )
  }

  return (
    <motion.article
      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, ease: SDS_EASE }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group h-full border border-[#C8BBA6] bg-[#FAF7F0] hover:border-[#30332D] transition-colors duration-300 flex flex-col justify-between"
    >
      {/* Top Browser Frame */}
      <div>
        <div className="flex items-center justify-between px-3.5 py-2 bg-[#E7DFD1]/80 border-b border-[#C8BBA6]">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="font-mono text-[10px] text-[#A65D48] shrink-0">
              {item.index}
            </span>
            <span className="text-[#C8BBA6]">/</span>
            <span className="font-mono text-[10px] text-[#8C7964] truncate">
              {domain}
            </span>
          </div>

          {item.hasClip ? (
            <span
              className={cn(
                'inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider px-1.5 py-0.5 transition-colors shrink-0',
                showAnimatedClip
                  ? 'bg-[#A65D48] text-[#F2EEE4]'
                  : 'bg-[#F2EEE4] border border-[#C8BBA6] text-[#777C61]'
              )}
            >
              <PlayCircle size={10} weight="fill" />
              <span>{showAnimatedClip ? 'CLIP' : 'MOTION'}</span>
            </span>
          ) : (
            <span className="font-mono text-[9px] uppercase tracking-wider text-[#8C7964] shrink-0">
              LIVE
            </span>
          )}
        </div>

        <Link
          to={`/work/${item.slug}`}
          className="block aspect-[16/10] overflow-hidden bg-[#DDD3C2] border-b border-[#C8BBA6]"
        >
          <img
            src={showAnimatedClip ? item.clipUrl : item.image}
            alt={item.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
        </Link>
      </div>

      {/* Uniform Editorial Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
            <span className="text-[#777C61] uppercase tracking-wider truncate">
              {item.category}
            </span>
            <span className="text-[#8C7964] truncate max-w-[130px]">
              {item.tags[0] ?? 'Shopify'}
            </span>
          </div>

          <Link to={`/work/${item.slug}`} className="block">
            <h3 className="font-display text-lg sm:text-xl font-medium tracking-tight text-[#30332D] group-hover:text-[#A65D48] transition-colors line-clamp-1">
              {item.brand}
            </h3>
          </Link>

          <p className="text-xs sm:text-sm text-[#30332D]/78 line-clamp-2 leading-relaxed min-h-[2.5rem]">
            {item.description}
          </p>
        </div>

        <div className="pt-3 border-t border-[#C8BBA6]/70 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0 overflow-hidden">
            {item.tech.slice(0, 2).map((t) => (
              <span
                key={t}
                className="px-2 py-0.5 bg-[#F2EEE4] border border-[#C8BBA6] font-mono text-[10px] text-[#8C7964] truncate"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {onQuickInspect && (
              <button
                type="button"
                onClick={() => onQuickInspect(item)}
                className="px-2.5 py-1 bg-[#E7DFD1] hover:bg-[#30332D] hover:text-[#F2EEE4] font-mono text-[10px] text-[#30332D] transition-colors"
              >
                Preview
              </button>
            )}
            <Link
              to={`/work/${item.slug}`}
              aria-label={`Inspect ${item.brand}`}
              className="w-7 h-7 border border-[#C8BBA6] bg-[#F2EEE4] flex items-center justify-center text-[#30332D] group-hover:bg-[#30332D] group-hover:text-[#F2EEE4] transition-colors"
            >
              <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  )
}
