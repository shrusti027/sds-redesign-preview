import { Link } from 'react-router-dom'
import { ArrowLeft } from '@phosphor-icons/react'
import { SITE_CONFIG } from '../data/site'

export function PrivacyPage() {
  return (
    <div className="py-14 sm:py-20 max-w-3xl mx-auto px-4 sm:px-8 space-y-6">
      <Link
        to="/"
        className="inline-flex items-center gap-2 font-mono text-xs text-[#8C7964] hover:text-[#30332D]"
      >
        <ArrowLeft size={14} />
        <span>Back to Home</span>
      </Link>
      <h1 className="font-display text-4xl font-medium text-[#30332D]">
        Privacy Policy
      </h1>
      <p className="text-sm text-[#30332D]/82 leading-relaxed">
        Shopify Dev Studio collects only the project brief and contact details you voluntarily submit when requesting a 24-hour First Look preview or scoping a storefront engagement. Information is used solely to communicate regarding your enquiry and is never sold to third parties.
      </p>
      <p className="text-sm text-[#30332D]/82 leading-relaxed">
        For privacy requests or data removal, contact{' '}
        <a
          href={`mailto:${SITE_CONFIG.contact.email}`}
          className="underline decoration-[#A65D48] underline-offset-4"
        >
          {SITE_CONFIG.contact.email}
        </a>
        .
      </p>
    </div>
  )
}

export function TermsPage() {
  return (
    <div className="py-14 sm:py-20 max-w-3xl mx-auto px-4 sm:px-8 space-y-6">
      <Link
        to="/"
        className="inline-flex items-center gap-2 font-mono text-xs text-[#8C7964] hover:text-[#30332D]"
      >
        <ArrowLeft size={14} />
        <span>Back to Home</span>
      </Link>
      <h1 className="font-display text-4xl font-medium text-[#30332D]">
        Terms of Engagement
      </h1>
      <p className="text-sm text-[#30332D]/82 leading-relaxed">
        All Shopify theme builds, integrations, migrations and complimentary 24-hour First Look previews are subject to written scope confirmation, eligibility verification and applicable Shopify platform terms.
      </p>
      <p className="text-sm text-[#30332D]/82 leading-relaxed">
        Shopify Dev Studio is an independent creative and technical commerce studio and is not affiliated with or endorsed by Shopify Inc. unless explicitly stated in verified documentation.
      </p>
    </div>
  )
}

export function NotFoundPage() {
  return (
    <div className="py-24 max-w-3xl mx-auto px-4 sm:px-8 text-center space-y-5">
      <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#A65D48]">
        404 · Page Not Found
      </span>
      <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#30332D]">
        This route is not part of the studio map.
      </h1>
      <p className="text-sm sm:text-base text-[#30332D]/80">
        Return to the homepage or browse Selected Work and Services.
      </p>
      <div className="pt-2">
        <Link
          to="/"
          className="inline-flex items-center px-6 py-3 rounded-full bg-[#30332D] text-[#F2EEE4] font-mono text-xs hover:bg-[#A65D48] transition-colors"
        >
          Return Home
        </Link>
      </div>
    </div>
  )
}
