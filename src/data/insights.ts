export interface InsightArticle {
  slug: string
  category: string
  title: string
  readingTime: string
  dateLabel: string
  isExperiment?: boolean
  excerpt: string
  sections: {
    heading: string
    body: string[]
  }[]
  hasTelemetryChart?: boolean
}

export const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    slug: 'native-shopify-sections-over-app-bloat',
    category: 'Shopify Architecture',
    title: 'When to build native Liquid sections instead of stacking storefront apps',
    readingTime: '5 min read',
    dateLabel: 'Studio Guide',
    excerpt:
      'How intentional Online Store 2.0 architecture keeps theme styling cohesive, reduces script contention and gives merchants cleaner editing control.',
    sections: [
      {
        heading: 'Why storefront bloat quietly erodes trust',
        body: [
          'Most Shopify stores do not start slow. They accumulate mismatched drawers, floating badges, announcement scripts and duplicate CSS bundles over months of quick app installs.',
          'Each extra script competes for main-thread execution on mid-range mobile devices and introduces subtle layout shifts right as a shopper reaches the Add to Cart button.',
        ],
      },
      {
        heading: 'Where native Liquid & JSON templates shine',
        body: [
          'Features like variant swatches, size guides, progress-bar cart drawers, FAQ accordions and structured editorial lookbooks belong directly inside your theme as merchant-editable sections.',
          'You retain complete typographic consistency, predictable responsive behaviour and zero third-party widget styling conflicts.',
        ],
      },
      {
        heading: 'When an app or API integration is still the right tool',
        body: [
          'Complex billing subscriptions, multi-warehouse ERP orchestration, tax compliance and review syndication benefit from dedicated backend services. The goal is disciplined separation: native storefront UI, purposeful backend tools.',
        ],
      },
    ],
    hasTelemetryChart: true,
  },
  {
    slug: 'designing-calm-product-pages',
    category: 'Storefront UX',
    title: 'Designing product detail pages that answer buyer questions without shouting',
    readingTime: '4 min read',
    dateLabel: 'UX Breakdown',
    excerpt:
      'Replacing urgency popups with crisp visual hierarchy, honest material details and thumb-friendly variant selection.',
    sections: [
      {
        heading: 'Information order matters more than decoration',
        body: [
          'A shopper arriving on a product page checks four things within seconds: what the object looks like in context, what variant options exist, what it costs and how shipping or sizing works.',
          'Keeping those signals legible above the fold on mobile—without sticky bars colliding with variant pickers—often improves usability more than any visual gimmick.',
        ],
      },
      {
        heading: 'Typography as an architecture tool',
        body: [
          'Pairing a confident grotesque display face with crisp monospace indices and specification tables lets detailed product metadata breathe without feeling cluttered.',
        ],
      },
    ],
  },
  {
    slug: 'seo-safe-shopify-migrations',
    category: 'Migration & Ops',
    title: 'A disciplined checklist for migrating from WooCommerce or Webflow to Shopify',
    readingTime: '6 min read',
    dateLabel: 'Technical Guide',
    excerpt:
      'Protecting organic search equity, structured URL redirects and product metafields during a platform transition.',
    sections: [
      {
        heading: 'Map every legacy URL before touching DNS',
        body: [
          'Shopify enforces clean `/products/`, `/collections/` and `/pages/` route prefixes. Exporting every indexed URL and building a verified 301 redirect map prevents quiet post-launch traffic drops.',
        ],
      },
      {
        heading: 'Audit metafields and variant limits early',
        body: [
          'Complex product attributes from WooCommerce or Magento should be mapped cleanly into Shopify metafields and metaobjects so collection filtering works natively on day one.',
        ],
      },
    ],
  },
  {
    slug: 'scroll-restraint-study-01',
    category: 'Studio Experiment',
    title: 'Experiment 01: Scroll-linked storefront framing without hijacking the scrollbar',
    readingTime: '3 min read',
    dateLabel: 'Studio Experiment',
    isExperiment: true,
    excerpt:
      'Exploring short, skippable GSAP ScrollTrigger transitions that showcase browser architecture while respecting native scroll and reduced motion.',
    sections: [
      {
        heading: 'Why 90% restraint wins on commerce sites',
        body: [
          'Motion should clarify spatial transitions—such as revealing a desktop storefront alongside its mobile counterpart—rather than trapping shoppers in multi-second scroll locks.',
        ],
      },
    ],
  },
]
