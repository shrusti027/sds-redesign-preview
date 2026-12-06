export type WorkCategory =
  | 'All'
  | 'Shopify Design & Development'
  | 'Framer & Digital Experiences'
  | 'Product Visualisation'
  | 'Integrations & Custom Builds'

export interface WorkCaseStudy {
  slug: string
  index: string
  title: string
  subtitle: string
  category: Exclude<WorkCategory, 'All'>
  badge: string
  isConcept: boolean
  liveUrl?: string
  aspect: 'landscape' | 'portrait' | 'wide'
  previewTheme: {
    canvas: string
    surface: string
    ink: string
    accent: string
    heroImage?: string
  }
  overview: string
  clientIndustry: string
  challenge: string
  approach: string
  designAndDev: string
  interactionNote: string
  deliverables: string[]
  verifiedNotes: string[]
}

export const WORK_ITEMS: WorkCaseStudy[] = [
  {
    slug: 'trivana-experiences',
    index: '01',
    title: 'Trivana Experiences',
    subtitle: 'Intentional sanctuary landing experience & waitlist architecture built in Framer.',
    category: 'Framer & Digital Experiences',
    badge: 'Studio Showcase · Framer Build',
    isConcept: false,
    liveUrl: 'https://lucky-basis-277475.framer.app/',
    aspect: 'wide',
    previewTheme: {
      canvas: '#1F211D',
      surface: '#2C2F29',
      ink: '#F2EEE4',
      accent: '#B59A78',
      heroImage:
        'https://framerusercontent.com/images/0JHBgHYExKUmt11xakNFK3r0.png?width=2816&height=1536',
    },
    overview:
      'An atmospheric digital home for Trivana’s 7-day curated reset in Thailand—balancing editorial letter-style storytelling, five experience pillars and a focused application flow.',
    clientIndustry: 'Hospitality & Curated Retreats',
    challenge:
      'Convey stillness, spatial depth and exclusivity without overwhelming visitors with itinerary clutter or aggressive booking prompts.',
    approach:
      'Structured the experience around calm vertical pacing: an editorial opening note, a 5-pillar horizontal/vertical rhythm, transparent host package framing and a dedicated `/apply` flow.',
    designAndDev:
      'Built in Framer with responsive breakpoints across desktop and mobile, calibrated typographic hierarchy and high-resolution environmental art direction.',
    interactionNote:
      'Restrained scroll reveals and soft hover transitions keep focus on the narrative and application CTA.',
    deliverables: [
      'Editorial Landing Architecture',
      '5-Pillar Experience Narrative',
      'Responsive Framer Build',
      'Application & Waitlist Flow',
    ],
    verifiedNotes: [
      'Live Framer showcase accessible at lucky-basis-277475.framer.app',
      'Built for desktop and mobile viewing with dedicated /apply pathway',
    ],
  },
  {
    slug: 'kanso-botanicals-storefront',
    index: '02',
    title: 'Kanso Botanicals',
    subtitle: 'Modular Online Store 2.0 storefront architecture with native bundle drawer.',
    category: 'Shopify Design & Development',
    badge: 'Concept Study · Self-Initiated',
    isConcept: true,
    aspect: 'landscape',
    previewTheme: {
      canvas: '#F2EEE4',
      surface: '#E7DFD1',
      ink: '#30332D',
      accent: '#777C61',
    },
    overview:
      'A self-initiated Shopify storefront study demonstrating how calm editorial pacing, transparent ingredient hierarchy and a zero-app native cart drawer work together for apothecary brands.',
    clientIndustry: 'Botanical Skincare (Concept Exploration)',
    challenge:
      'Skincare PDPs frequently bury formulation clarity beneath stacked third-party upsell widgets that slow down mobile browsing.',
    approach:
      'Designed an asymmetric two-column PDP with sticky ritual notes, swatch-linked variant imagery and a native Liquid cart drawer supporting tier progress without extra app scripts.',
    designAndDev:
      'Architected as reusable Online Store 2.0 JSON templates and merchant-editable Liquid sections using clean CSS grid and progressive image loading.',
    interactionNote:
      'Clip-path gallery transitions and subtle variant state feedback with full keyboard and screen-reader support.',
    deliverables: [
      'Concept Storefront System',
      'OS 2.0 PDP & Collection UX',
      'Native Cart Drawer Logic',
      'Desktop & Mobile Views',
    ],
    verifiedNotes: [
      'Clearly labelled self-initiated concept study — not a live client deployment',
      'Demonstrates SDS approach to native Shopify section architecture',
    ],
  },
  {
    slug: 'atelier-form-object-study',
    index: '03',
    title: 'Atelier Form 04',
    subtitle: 'Tactile 3D material close-ups and interactive product inspection for homeware.',
    category: 'Product Visualisation',
    badge: 'Concept Study · Self-Initiated',
    isConcept: true,
    aspect: 'portrait',
    previewTheme: {
      canvas: '#DDD3C2',
      surface: '#F2EEE4',
      ink: '#30332D',
      accent: '#A65D48',
    },
    overview:
      'An exploration into blending editorial product staging with lightweight interactive 3D inspection for sculptural ceramic and lighting objects.',
    clientIndustry: 'Objects & Homeware (Concept Exploration)',
    challenge:
      'Flat studio cutouts often fail to communicate surface texture, glaze warmth and proportion on a digital product page.',
    approach:
      'Paired crisp editorial stills with a single palette-matched interactive 3D viewport that degrades cleanly to static high-resolution imagery on reduced-motion or low-power devices.',
    designAndDev:
      'Built around Three.js / React Three Fiber material tuning with matte clay shaders, controlled lighting and strict mobile fallback.',
    interactionNote:
      'Pointer-responsive subtle rotation plus angle presets synced to variant colour swatches.',
    deliverables: [
      '3D Material & Lighting Study',
      'PDP Inspection Pattern',
      'Mobile Fallback Strategy',
    ],
    verifiedNotes: [
      'Clearly labelled self-initiated 3D & UX concept study',
      'Built to illustrate SDS Product Visualisation capability',
    ],
  },
  {
    slug: 'variant-ledger-b2b-engine',
    index: '04',
    title: 'Ledger Bulk Matrix',
    subtitle: 'High-SKU wholesale ordering grid & ERP sync blueprint for Shopify.',
    category: 'Integrations & Custom Builds',
    badge: 'Concept Study · Technical Architecture',
    isConcept: true,
    aspect: 'landscape',
    previewTheme: {
      canvas: '#E7DFD1',
      surface: '#F2EEE4',
      ink: '#30332D',
      accent: '#B59A78',
    },
    overview:
      'A technical storefront and integration blueprint for B2B merchants managing deep size/finish matrices and scheduled ERP inventory feeds.',
    clientIndustry: 'B2B Apparel & Hardware (Concept Architecture)',
    challenge:
      'Standard consumer product pages force wholesale buyers into dozens of clicks per order when purchasing across multiple SKUs.',
    approach:
      'Created a keyboard-accessible matrix grid allowing instant quantity entry per variant, backed by webhook-driven stock validation and Shopify Flow tagging.',
    designAndDev:
      'Combines clean tabular typography in GT Pressura Mono with batched Cart API updates and explicit stock-limit validation.',
    interactionNote:
      'Instant subtotal reconciliation and inline error clarity without page reloads.',
    deliverables: [
      'B2B Ordering Matrix UI',
      'Cart API Batching Pattern',
      'Webhook & Flow Sync Spec',
    ],
    verifiedNotes: [
      'Clearly labelled technical concept architecture',
      'Illustrates SDS B2B & Large Variant Catalogue Engineering scope',
    ],
  },
]

export const WORK_CATEGORIES: WorkCategory[] = [
  'All',
  'Framer & Digital Experiences',
  'Shopify Design & Development',
  'Product Visualisation',
  'Integrations & Custom Builds',
]
