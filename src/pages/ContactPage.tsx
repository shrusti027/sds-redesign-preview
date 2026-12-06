import { useState } from 'react'
import { ArrowUpRight, CalendarBlank, EnvelopeSimple, Sparkle } from '@phosphor-icons/react'
import { SITE_CONFIG } from '../data/site'
import { cn } from '../lib/utils'

export function ContactPage() {
  const [flow, setFlow] = useState<'project' | 'mockup'>('project')
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    storeUrl: '',
    projectType: 'Custom Shopify Theme Build',
    budgetRange: 'To be discussed',
    timeline: '4–8 weeks',
    details: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim()) return
    setSubmitted(true)
  }

  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left column: Invitation & verified channels */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A65D48]">
              START A PROJECT
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-medium leading-[1.06] tracking-[-0.03em] text-[#30332D]">
              Let us build something unmistakable.
            </h1>
            <p className="text-base text-[#30332D]/82 leading-relaxed">
              Choose between a scoped project enquiry or our complimentary 24-hour First Look homepage preview. Every enquiry is reviewed directly by the studio.
            </p>
          </div>

          <div className="rounded-2xl border border-[#C8BBA6] bg-[#E7DFD1]/60 p-6 space-y-4">
            <h2 className="font-display text-lg font-medium text-[#30332D]">
              What happens after you submit
            </h2>
            <ol className="space-y-2.5 text-sm text-[#30332D]/82 list-decimal list-inside">
              <li>We review your store URL, brand goals and technical scope.</li>
              <li>For 24H First Look requests, we confirm inputs and eligibility before starting the 24-hour clock.</li>
              <li>You receive a direct response with practical options or a Calendly discovery link.</li>
            </ol>
          </div>

          <div className="space-y-3 pt-2 border-t border-[#C8BBA6]">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#8C7964]">
              Verified Contact Channels
            </h3>
            <div className="space-y-2 text-sm">
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="flex items-center gap-2 text-[#30332D] hover:text-[#A65D48]"
              >
                <EnvelopeSimple size={16} />
                <span>{SITE_CONFIG.contact.email}</span>
              </a>
              <a
                href={SITE_CONFIG.contact.calendlyUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-[#30332D] hover:text-[#A65D48]"
              >
                <CalendarBlank size={16} />
                <span>Schedule a 30-minute discovery call</span>
                <ArrowUpRight size={13} />
              </a>
              <p className="font-mono text-xs text-[#8C7964] pt-2">
                {SITE_CONFIG.contact.serviceArea}
              </p>
            </div>
          </div>
        </div>

        {/* Right column: Enquiry / 24H Mockup Form */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-[#C8BBA6] bg-[#FAF7F0] p-6 sm:p-10 space-y-6 sds-clay-shadow">
            <div className="grid grid-cols-2 p-1 rounded-full bg-[#E7DFD1] border border-[#C8BBA6]">
              <button
                type="button"
                onClick={() => {
                  setFlow('project')
                  setSubmitted(false)
                }}
                className={cn(
                  'py-2.5 px-4 rounded-full font-mono text-xs transition-all',
                  flow === 'project'
                    ? 'bg-[#30332D] text-[#F2EEE4]'
                    : 'text-[#30332D]/78 hover:text-[#30332D]'
                )}
              >
                Project Enquiry
              </button>
              <button
                type="button"
                onClick={() => {
                  setFlow('mockup')
                  setSubmitted(false)
                }}
                className={cn(
                  'py-2.5 px-4 rounded-full font-mono text-xs transition-all',
                  flow === 'mockup'
                    ? 'bg-[#A65D48] text-[#F2EEE4]'
                    : 'text-[#30332D]/78 hover:text-[#30332D]'
                )}
              >
                24H First Look Request
              </button>
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-[#E7DFD1] border border-[#C8BBA6] space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#A65D48]">
                  <Sparkle size={15} weight="fill" />
                  <span>Local Preview Submission Captured</span>
                </div>
                <p className="text-sm sm:text-base text-[#30332D] leading-relaxed">
                  Thanks, {form.name}. This local preview does not transmit form data externally. To connect with the studio directly, email{' '}
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="underline decoration-[#A65D48] underline-offset-4"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="font-mono text-xs underline underline-offset-4 text-[#8C7964] hover:text-[#30332D]"
                >
                  Edit or reset brief
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-[#8C7964] mb-1.5">
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-xl bg-[#F2EEE4] border border-[#C8BBA6] text-sm text-[#30332D]"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-[#8C7964] mb-1.5">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#F2EEE4] border border-[#C8BBA6] text-sm text-[#30332D]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-[#8C7964] mb-1.5">
                      Brand / Store URL
                    </label>
                    <input
                      type="text"
                      value={form.storeUrl}
                      onChange={(e) => setForm({ ...form, storeUrl: e.target.value })}
                      placeholder="https://yourstore.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#F2EEE4] border border-[#C8BBA6] text-sm text-[#30332D]"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-[#8C7964] mb-1.5">
                      Project Type
                    </label>
                    <select
                      value={form.projectType}
                      onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F2EEE4] border border-[#C8BBA6] text-sm text-[#30332D]"
                    >
                      <option>Custom Shopify Theme Build</option>
                      <option>Theme Customization &amp; CRO</option>
                      <option>Platform Migration to Shopify</option>
                      <option>API / ERP / Flow Integration</option>
                      <option>Branding, Packaging &amp; 3D Visuals</option>
                      <option>Headless / Hydrogen / Framer Build</option>
                    </select>
                  </div>
                </div>

                {flow === 'project' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-[#8C7964] mb-1.5">
                        Budget Range (Optional)
                      </label>
                      <select
                        value={form.budgetRange}
                        onChange={(e) => setForm({ ...form, budgetRange: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#F2EEE4] border border-[#C8BBA6] text-sm text-[#30332D]"
                      >
                        <option>To be discussed</option>
                        <option>Focused Sprint / Audit</option>
                        <option>Full Theme Redesign &amp; Build</option>
                        <option>Enterprise / Multi-system Integration</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-[#8C7964] mb-1.5">
                        Target Timeline
                      </label>
                      <select
                        value={form.timeline}
                        onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#F2EEE4] border border-[#C8BBA6] text-sm text-[#30332D]"
                      >
                        <option>Immediate (1–3 weeks)</option>
                        <option>4–8 weeks</option>
                        <option>Flexible / Exploratory</option>
                      </select>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-[#8C7964] mb-1.5">
                    {flow === 'mockup'
                      ? 'Brand Context & Storefront Goals for Your 24H Preview'
                      : 'Project Details'}
                  </label>
                  <textarea
                    rows={4}
                    value={form.details}
                    onChange={(e) => setForm({ ...form, details: e.target.value })}
                    placeholder={
                      flow === 'mockup'
                        ? 'Share your product focus, brand aesthetic, reference links and key pages...'
                        : 'Outline what you are launching, improving or integrating...'
                    }
                    className="w-full px-4 py-3 rounded-xl bg-[#F2EEE4] border border-[#C8BBA6] text-sm text-[#30332D]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-full bg-[#30332D] text-[#F2EEE4] font-mono text-xs tracking-wide hover:bg-[#A65D48] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                  <span>
                    {flow === 'mockup'
                      ? 'Submit 24H First Look Request'
                      : 'Send Project Enquiry'}
                  </span>
                  <ArrowUpRight size={15} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
