export const SITE_CONFIG = {
  brand: 'Shopify Dev Studio',
  shortMark: 'SDS',
  tagline: 'We turn your vision into a living storefront.',
  supportLine:
    'Design, build and grow a Shopify experience that feels unmistakably yours.',
  contact: {
    email: 'consult@shopifydevstudio.tech',
    secondaryEmail: 'shopifydevstudioo@gmail.com',
    calendlyUrl: 'https://calendly.com/shopifydevstudioo/30min',
    whatsappUrl:
      'https://wa.me/917487080421?text=Hello%20Shopify%20Dev%20Studio%20%E2%80%94%20I%20would%20like%20to%20discuss%20a%20project',
    discordUrl: 'https://discord.gg/GcfkVXsn',
    serviceArea: 'Remote Worldwide · Shopify & Digital Commerce Studio',
  },
  navLinks: [
    { label: 'Home', to: '/' },
    { label: 'Work', to: '/work' },
    { label: 'Services', to: '/services' },
    { label: 'Studio', to: '/studio' },
    { label: 'About Us', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ],
  footerLinks: [
    { label: 'Home', to: '/' },
    { label: 'Work', to: '/work' },
    { label: 'Services', to: '/services' },
    { label: 'Studio', to: '/studio' },
    { label: 'About Us', to: '/about' },
    { label: 'Insights', to: '/insights' },
    { label: 'Contact', to: '/contact' },
  ],
  capabilityStrip: [
    'Shopify',
    'Design × Development',
    'Brand × Growth',
    'Theme Architecture',
    'API & Flow Automation',
  ],
} as const

export interface ProcessStep {
  index: string
  title: string
  summary: string
  detail: string
  outputs: string[]
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01',
    title: 'Discover',
    summary:
      'Clarify brand positioning, customer friction, catalogue structure and technical scope before a single pixel is drawn.',
    detail:
      'We audit your existing storefront, product merchandising, app dependencies and operational workflows to isolate what genuinely moves buyer confidence.',
    outputs: ['Brand & UX audit', 'Catalogue & platform map', 'Scoped project roadmap'],
  },
  {
    index: '02',
    title: 'Design',
    summary:
      'Shape an unmistakable visual system—editorial typography, responsive desktop and mobile layouts, and tactile product presentation.',
    detail:
      'Every collection, product page, cart drawer and brand touchpoint is designed in Figma with clear hierarchy, accessible contrast and purposeful motion rules.',
    outputs: ['Figma design system', 'Desktop & mobile layouts', 'Motion & interaction spec'],
  },
  {
    index: '03',
    title: 'Build',
    summary:
      'Translate approved designs into modular Shopify Liquid themes, custom sections, integrations and clean, maintainable code.',
    detail:
      'Merchants receive editable theme sections, native cart and merchandising logic, and carefully scoped API or Flow connections without unnecessary bloat.',
    outputs: ['Custom Liquid & JS architecture', 'Merchant-editable sections', 'App & API integration'],
  },
  {
    index: '04',
    title: 'Launch',
    summary:
      'Validate responsive behaviour, checkout flows, SEO redirects and cross-device quality before handoff and ongoing support.',
    detail:
      'We run thorough pre-launch QA across viewports, verify tracking events and redirect maps, and hand over documentation so your team owns the store with confidence.',
    outputs: ['Cross-device QA checklist', 'SEO & redirect verification', 'Launch & post-launch support'],
  },
]

export interface WorkingPrinciple {
  index: string
  title: string
  description: string
}

export const WORKING_PRINCIPLES: WorkingPrinciple[] = [
  {
    index: '01',
    title: 'Clarity over noise',
    description:
      'Strong commerce experiences remove hesitation. Hierarchy, copy and product framing should guide shoppers calmly rather than competing for attention.',
  },
  {
    index: '02',
    title: 'Craft in the browser',
    description:
      'A design only succeeds when it feels responsive, legible and reliable across real phones, real connections and real Shopify data.',
  },
  {
    index: '03',
    title: 'Maintainable engineering',
    description:
      'We build native, merchant-editable Shopify sections and cleanly scoped integrations so teams are never locked out of updating their own storefront.',
  },
  {
    index: '04',
    title: 'Transparent scope',
    description:
      'No inflated promises or hidden platform caveats. We clarify Shopify plan limits, API behaviour and operational realities before work begins.',
  },
  {
    index: '05',
    title: 'Direct collaboration',
    description:
      'You work directly with the designers and engineers shaping your storefront, keeping feedback tight and decisions grounded.',
  },
]

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'mockup-included',
    question: 'What is included in the 24-hour mockup?',
    answer:
      'SDS First Look delivers a complimentary, responsive homepage design preview tailored around your brand—presented as a live preview hosted on Vercel alongside access to the Figma design file.',
  },
  {
    id: 'mockup-responsive',
    question: 'Is the mockup responsive for desktop and mobile?',
    answer:
      'Yes. Every First Look preview is designed for both desktop/laptop viewports and mobile screens so you can evaluate typography, spacing and product framing across devices.',
  },
  {
    id: 'figma-live-preview',
    question: 'Will I receive the Figma file and a live preview?',
    answer:
      'Yes. Once eligibility and brand inputs are confirmed and the 24-hour window begins, you receive both the hosted Vercel preview link and access to the Figma file.',
  },
  {
    id: 'customise-existing',
    question: 'Can SDS customise my existing Shopify theme?',
    answer:
      'Yes. Alongside bespoke theme builds, we refine and extend existing Shopify themes—adding custom Liquid sections, improved product and collection templates, native cart drawers and performance cleanups.',
  },
  {
    id: 'migration',
    question: 'Can SDS migrate my store from WooCommerce or another platform?',
    answer:
      'Yes. We handle structured migrations from WooCommerce, Magento, Squarespace, Webflow and other supported platforms, including product/customer data planning and SEO-preserving URL redirect mapping.',
  },
  {
    id: 'branding-packaging',
    question: 'Does SDS offer logo, branding and packaging design?',
    answer:
      'Yes. Our studio bridges digital storefronts with brand identity, logo systems, art direction, packaging concepts, labels and 3D product visualisation so your brand feels cohesive online and in hand.',
  },
  {
    id: 'integrations',
    question: 'Can SDS integrate third-party tools, APIs or ERP systems?',
    answer:
      'Yes. We connect Shopify with external ERPs, CRMs, inventory and warehouse platforms, webhooks, Shopify Flow automations and custom app workflows—always scoped around your Shopify plan and API requirements.',
  },
  {
    id: 'timelines-pricing',
    question: 'How are timelines, pricing and ongoing support determined?',
    answer:
      'After an initial discovery review of your store, catalogue complexity and custom requirements, we provide a clear written scope, milestone timeline and pricing breakdown—plus optional ongoing support arrangements after launch.',
  },
]
