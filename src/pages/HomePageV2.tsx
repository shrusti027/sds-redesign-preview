import { Link } from 'react-router-dom'
import { ArrowUpRight } from '@phosphor-icons/react'
import { HeroOpeningAnimation } from '../components/home/HeroOpeningAnimation'
import { CapabilityMarquee } from '../components/home/CapabilityMarquee'
import { HomeServicesShowcase } from '../components/home/HomeServicesShowcase'
import { FirstLookExperience } from '../components/home/FirstLookExperience'
import { InteractiveProcessTimeline } from '../components/home/InteractiveProcessTimeline'
import { StudioPointOfView } from '../components/home/StudioPointOfView'
import { EditorialFaqSection } from '../components/home/EditorialFaqSection'
import { WorkBrowserCard } from '../components/work/WorkBrowserCard'
import { EXTRACTED_WORK_ITEMS } from '../data/workExtracted'

interface HomePageV2Props {
  onOpenDrawer: (mode: 'mockup' | 'project') => void
}

export function HomePageV2({ onOpenDrawer }: HomePageV2Props) {
  const featuredWork = EXTRACTED_WORK_ITEMS.slice(0, 3)

  return (
    <div>
      {/* 01 — Opening Hero Animation */}
      <HeroOpeningAnimation onStartProject={() => onOpenDrawer('project')} />

      {/* 02 — Seamless Editorial Capability Marquee */}
      <CapabilityMarquee />

      {/* 03 & 04 — Editorial Services Introduction + Visual Capability Showcase */}
      <HomeServicesShowcase />

      {/* 05 — Selected Work */}
      <section className="py-16 sm:py-24 border-t border-[#C8BBA6]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-12">
            <div className="space-y-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8C7964]">
                02 / Selected Work · {EXTRACTED_WORK_ITEMS.length} Works
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.025em] text-[#30332D]">
                Work that speaks for itself.
              </h2>
            </div>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#C8BBA6] bg-[#FAF7F0] font-mono text-xs text-[#30332D] hover:border-[#30332D] transition-colors self-start sm:self-auto"
            >
              <span>View all {EXTRACTED_WORK_ITEMS.length} works</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="space-y-6">
            <WorkBrowserCard item={featuredWork[0]} variant="spotlight" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {featuredWork.slice(1).map((item) => (
                <WorkBrowserCard key={item.slug} item={item} variant="grid" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 06 — SDS First Look (Interactive 24H Preview Experience) */}
      <FirstLookExperience onRequestMockup={() => onOpenDrawer('mockup')} />

      {/* 07 — Interactive Process Timeline */}
      <InteractiveProcessTimeline />

      {/* 08 — Studio Point of View (Concise Editorial Manifesto) */}
      <StudioPointOfView />

      {/* 09 — Editorial Hover/Pin FAQ */}
      <EditorialFaqSection />

      {/* 10 — Final CTA */}
      <section className="pt-8 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="rounded-[28px] bg-[#30332D] text-[#F2EEE4] px-6 sm:px-14 py-14 sm:py-20 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B59A78]">
                Start With Clarity
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.06] tracking-[-0.025em]">
                Ready to bring your vision to life?
              </h2>
              <p className="text-sm sm:text-base text-[#F2EEE4]/78 leading-relaxed">
                Share your storefront goals for a scoped proposal, or request a complimentary 24-hour homepage preview.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <button
                type="button"
                onClick={() => onOpenDrawer('project')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F2EEE4] text-[#30332D] font-mono text-xs tracking-wide hover:bg-[#E7DFD1] active:scale-[0.98] transition-all"
              >
                <span>Start a Project</span>
                <ArrowUpRight size={15} />
              </button>
              <button
                type="button"
                onClick={() => onOpenDrawer('mockup')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#F2EEE4]/35 text-[#F2EEE4] font-mono text-xs tracking-wide hover:border-[#A65D48] hover:bg-[#A65D48] active:scale-[0.98] transition-all"
              >
                <span>Get Your 24H Mockup</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
