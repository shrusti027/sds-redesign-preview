import { useState } from 'react'
import { ArrowUpRight, ArrowLeft } from '@phosphor-icons/react'
import { INSIGHTS_ARTICLES, type InsightArticle } from '../data/insights'
import { ArchitectureChart } from '../components/insights/ArchitectureChart'

interface InsightsPageProps {
  onOpenDrawer: (mode: 'mockup' | 'project') => void
}

export function InsightsPage({ onOpenDrawer }: InsightsPageProps) {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null)
  const activeArticle: InsightArticle | undefined = INSIGHTS_ARTICLES.find(
    (a) => a.slug === selectedSlug
  )

  if (activeArticle) {
    return (
      <div className="py-12 sm:py-20">
        <article className="max-w-3xl mx-auto px-4 sm:px-8 space-y-8">
          <button
            type="button"
            onClick={() => setSelectedSlug(null)}
            className="inline-flex items-center gap-2 font-mono text-xs text-[#8C7964] hover:text-[#30332D]"
          >
            <ArrowLeft size={14} />
            <span>Back to all Insights</span>
          </button>

          <header className="space-y-4 pb-6 border-b border-[#C8BBA6]">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
              <span className="text-[#A65D48] uppercase tracking-wider">
                {activeArticle.category}
              </span>
              <span className="text-[#8C7964]">· {activeArticle.readingTime}</span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#E7DFD1] text-[#30332D]">
                {activeArticle.dateLabel}
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.025em] text-[#30332D]">
              {activeArticle.title}
            </h1>
            <p className="text-base sm:text-lg text-[#30332D]/80 leading-relaxed">
              {activeArticle.excerpt}
            </p>
          </header>

          <div className="space-y-8">
            {activeArticle.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="font-display text-2xl font-medium text-[#30332D]">
                  {sec.heading}
                </h2>
                {sec.body.map((p, idx) => (
                  <p key={idx} className="text-base text-[#30332D]/84 leading-relaxed">
                    {p}
                  </p>
                ))}
              </section>
            ))}

            {activeArticle.hasTelemetryChart && <ArchitectureChart />}
          </div>

          <div className="pt-8 border-t border-[#C8BBA6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#30332D]/80">
              Want SDS to audit your storefront stack or design a cleaner architecture?
            </p>
            <button
              type="button"
              onClick={() => onOpenDrawer('project')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#30332D] text-[#F2EEE4] font-mono text-xs hover:bg-[#A65D48] transition-colors shrink-0"
            >
              <span>Start a Project</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        </article>
      </div>
    )
  }

  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        <header className="max-w-3xl space-y-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A65D48]">
            INSIGHTS &amp; STUDIO NOTES
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-medium leading-[1.04] tracking-[-0.03em] text-[#30332D]">
            Shopify engineering, storefront UX and design breakdowns.
          </h1>
          <p className="text-base sm:text-lg text-[#30332D]/80 leading-relaxed">
            Practical technical guides, commerce explainers and clearly labelled studio experiments.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {INSIGHTS_ARTICLES.map((article) => (
            <button
              key={article.slug}
              type="button"
              onClick={() => setSelectedSlug(article.slug)}
              className="text-left rounded-3xl border border-[#C8BBA6] bg-[#FAF7F0] p-7 sm:p-8 hover:border-[#30332D]/55 transition-colors flex flex-col justify-between gap-6 group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-[#A65D48] uppercase tracking-wider">
                    {article.category}
                  </span>
                  <span className="text-[#8C7964]">{article.readingTime}</span>
                </div>
                <h2 className="font-display text-2xl font-medium tracking-tight text-[#30332D] group-hover:text-[#A65D48] transition-colors">
                  {article.title}
                </h2>
                <p className="text-sm text-[#30332D]/80 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-[#C8BBA6]/60 flex items-center justify-between font-mono text-xs text-[#30332D]">
                <span className="text-[#8C7964]">{article.dateLabel}</span>
                <span className="inline-flex items-center gap-1 group-hover:text-[#A65D48]">
                  Read article <ArrowUpRight size={14} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
