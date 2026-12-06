import { Link } from 'react-router-dom'
import { ArrowUpRight } from '@phosphor-icons/react'
import { PROCESS_STEPS, WORKING_PRINCIPLES } from '../data/site'
import { ScrollWordReveal } from '../components/motion/MotionPrimitives'

interface StudioPageProps {
  onOpenDrawer: (mode: 'mockup' | 'project') => void
}

export function StudioPage({ onOpenDrawer }: StudioPageProps) {
  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-20">
        {/* Intro */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A65D48]">
              01 / ABOUT SHOPIFY DEV STUDIO
            </span>
            <h1 className="font-display text-4xl sm:text-6xl font-medium leading-[1.04] tracking-[-0.03em] text-[#30332D]">
              A focused creative commerce studio built around Shopify craft.
            </h1>
            <p className="text-base sm:text-lg text-[#30332D]/82 leading-relaxed max-w-2xl">
              Shopify Dev Studio brings together storefront design, custom Shopify engineering, brand identity, product presentation, system integrations and ongoing growth support.
            </p>
          </div>
          <div className="lg:col-span-4 rounded-2xl border border-[#C8BBA6] bg-[#E7DFD1]/65 p-6 space-y-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8C7964]">
              Platform Context
            </span>
            <p className="text-sm text-[#30332D]/85 leading-relaxed">
              Shopify supplies the commerce engine and operating infrastructure. SDS is an independent studio shaping the brand experience, custom code and connected workflows on top of it.
            </p>
          </div>
        </header>

        {/* Point of view */}
        <section className="py-12 border-y border-[#C8BBA6]">
          <ScrollWordReveal
            text="Good commerce combines brand clarity, thoughtful UX and reliable implementation so every visitor understands your product effortlessly."
            highlightWord="thoughtful"
          />
        </section>

        {/* Working Principles */}
        <section className="space-y-8">
          <div className="max-w-xl space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8C7964]">
              02 / Working Principles
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#30332D]">
              How we approach every storefront.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WORKING_PRINCIPLES.map((p) => (
              <div
                key={p.index}
                className="rounded-2xl border border-[#C8BBA6] bg-[#FAF7F0] p-6 space-y-3"
              >
                <span className="font-mono text-xs text-[#A65D48]">{p.index}</span>
                <h3 className="font-display text-xl font-medium text-[#30332D]">
                  {p.title}
                </h3>
                <p className="text-sm text-[#30332D]/80 leading-relaxed">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Process Detail */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8C7964]">
                03 / Delivery Rhythm
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#30332D]">
                Discover → Design → Build → Launch
              </h2>
            </div>
            <Link
              to="/services"
              className="font-mono text-xs text-[#A65D48] hover:underline underline-offset-4"
            >
              Inspect full service catalogue →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.index}
                className="rounded-2xl border border-[#C8BBA6] bg-[#E7DFD1]/50 p-6 sm:p-8 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#A65D48]">
                    STAGE {step.index}
                  </span>
                  <span className="font-display text-2xl font-medium text-[#30332D]">
                    {step.title}
                  </span>
                </div>
                <p className="text-sm text-[#30332D]/85 leading-relaxed">
                  {step.detail}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {step.outputs.map((out) => (
                    <span
                      key={out}
                      className="px-2.5 py-1 rounded-full bg-[#F2EEE4] border border-[#C8BBA6] font-mono text-[10px] text-[#30332D]"
                    >
                      {out}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Studio CTA */}
        <div className="rounded-3xl bg-[#30332D] text-[#F2EEE4] p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-3xl font-medium tracking-tight">
              Want to see how your brand could look before committing?
            </h2>
            <p className="text-sm text-[#F2EEE4]/80">
              Explore SDS First Look—a complimentary, responsive homepage preview hosted on Vercel with Figma file access.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenDrawer('mockup')}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F2EEE4] text-[#30332D] font-mono text-xs hover:bg-[#E7DFD1] transition-colors shrink-0"
          >
            <span>Get Your 24H Mockup</span>
            <ArrowUpRight size={15} />
          </button>
        </div>
      </div>
    </div>
  )
}
