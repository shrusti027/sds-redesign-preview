export interface ServiceOffering {
  id: string
  name: string
  description: string
  featured?: boolean
  whoItIsFor?: string
  problemSolved?: string
  deliverables?: string[]
}

export interface ServiceFamily {
  id: string
  code: string
  title: string
  summary: string
  offerings: ServiceOffering[]
}

export const SERVICE_FAMILIES: ServiceFamily[] = [
  {
    id: 'shopify-design-engineering',
    code: 'A',
    title: 'Shopify & e-commerce design and engineering',
    summary:
      'Bespoke storefronts, modular Liquid architecture, conversion-conscious product journeys and Shopify Plus capabilities.',
    offerings: [
      {
        id: 'shopify-store-design',
        name: 'Shopify Store Design & Theme Layouts',
        description:
          'Custom, conversion-conscious storefront layouts and page structures tailored to the brand and customer journey.',
        featured: true,
        whoItIsFor: 'Brands launching a new flagship storefront or outgrowing a generic theme.',
        problemSolved: 'Replaces cookie-cutter templates with an intentional visual hierarchy that guides shoppers clearly.',
        deliverables: ['Responsive Figma layouts', 'Homepage, collection & PDP system', 'Visual style tokens'],
      },
      {
        id: 'shopify-theme-customization',
        name: 'Shopify Theme Customization',
        description:
          'Refinement and extension of existing Shopify themes, including sections, templates, styling and functionality.',
      },
      {
        id: 'custom-shopify-theme-dev',
        name: 'Custom Shopify Theme Development',
        description:
          'Bespoke theme architecture and custom Liquid, CSS and JavaScript development.',
        featured: true,
        whoItIsFor: 'Merchants who want clean, maintainable Online Store 2.0 code built around their exact brand.',
        problemSolved: 'Eliminates bloated theme code and rigid page structures while preserving full merchant editability.',
        deliverables: ['Custom OS 2.0 theme', 'Modular Liquid sections & schemas', 'Cross-browser QA'],
      },
      {
        id: 'figma-to-shopify',
        name: 'Figma-to-Shopify Development',
        description:
          'Translate approved Figma designs into responsive, functional Shopify storefronts and reusable theme sections.',
      },
      {
        id: 'custom-sections-components',
        name: 'Custom Shopify Sections & Components',
        description:
          'Reusable, merchant-editable sections, blocks, page templates and interface components.',
      },
      {
        id: 'pdp-collection-cart-ux',
        name: 'Product Page, Collection & Cart UX',
        description:
          'Custom product detail pages, collections, navigation, cart drawers, filters, swatches, size guides and shopping experiences.',
        featured: true,
      },
      {
        id: 'checkout-extensibility',
        name: 'Checkout Extensibility & Post-purchase Experiences',
        description:
          'Supported checkout extensions, thank-you page experiences and post-purchase flows, subject to Shopify plan and platform capabilities.',
      },
      {
        id: 'b2b-wholesale',
        name: 'B2B & Wholesale Shopify Stores',
        description:
          'Wholesale catalogues, customer-specific pricing, bulk order flows, gated access and B2B workflows.',
      },
      {
        id: 'product-configurators',
        name: 'Product Configurators & Personalisation',
        description:
          'Interactive product options, engraving, monogramming, customisation and pricing logic.',
      },
      {
        id: 'shopify-markets',
        name: 'Shopify Markets & International Store Setup',
        description:
          'Multi-currency, multi-language and regional storefront configuration with localisation and market-specific UX.',
      },
      {
        id: 'subscriptions-membership',
        name: 'Subscriptions & Membership Experiences',
        description:
          'Subscription storefront experiences, customer portal customisation and membership flows.',
      },
      {
        id: 'shopify-plus-solutions',
        name: 'Shopify Plus & Advanced Commerce Solutions',
        description:
          'Advanced storefront and commerce implementation for eligible Shopify Plus requirements.',
      },
    ],
  },
  {
    id: 'custom-dev-apis-integrations',
    code: 'B',
    title: 'Custom development, APIs & integrations',
    summary:
      'Connecting Shopify cleanly with your operational stack, headless architectures and bespoke web platforms.',
    offerings: [
      {
        id: 'custom-shopify-apps',
        name: 'Custom Shopify App Development',
        description:
          'Private/custom app functionality, admin tools and tailored commerce workflows.',
      },
      {
        id: 'api-integration',
        name: 'API Integration & Third-party Connectivity',
        description:
          'Connect Shopify with external platforms, software, databases, services and business systems.',
        featured: true,
      },
      {
        id: 'erp-crm-inventory',
        name: 'ERP, CRM & Inventory Integrations',
        description:
          'Connect commerce operations with ERP, CRM, inventory, warehouse and supplier systems.',
      },
      {
        id: 'shopify-flow-automation',
        name: 'Shopify Flow & Workflow Automation',
        description:
          'Automate order routing, inventory alerts, customer tagging and operational workflows.',
      },
      {
        id: 'webhooks-data-sync',
        name: 'Webhooks & Data Synchronisation',
        description:
          'Event-driven integrations and data synchronisation between Shopify and connected systems.',
      },
      {
        id: 'custom-fullstack-web',
        name: 'Custom Full-stack Web Development',
        description:
          'Custom web platforms, dashboards and tools using appropriate technologies such as React or Next.js.',
      },
      {
        id: 'headless-hydrogen',
        name: 'Headless Shopify / Hydrogen Storefronts',
        description:
          'Decoupled Shopify storefront architecture for specialised performance, experience or integration needs.',
      },
      {
        id: 'framer-websites',
        name: 'Framer Websites & Interactive Digital Experiences',
        description:
          'Editorial Framer builds and CMS-led interactive websites where appropriate.',
      },
      {
        id: 'web3-crypto-frontends',
        name: 'Web3 / Crypto Platform Frontends',
        description:
          'Specialist frontend experiences for Web3 or crypto projects, subject to project fit and compliance requirements.',
      },
    ],
  },
  {
    id: 'performance-seo-cro',
    code: 'C',
    title: 'Performance, SEO & conversion growth',
    summary:
      'Focused technical speed, search structure, measurement accuracy and conversion-friction removal.',
    offerings: [
      {
        id: 'speed-performance',
        name: 'Website Speed & Performance Optimization',
        description:
          'Improve storefront loading, rendering, asset delivery and technical performance.',
        featured: true,
      },
      {
        id: 'technical-seo',
        name: 'Technical SEO Optimization',
        description:
          'Technical audits, crawlability, indexing, metadata, structured data and site architecture improvements.',
      },
      {
        id: 'onpage-content-seo',
        name: 'On-page & Content SEO',
        description:
          'Optimise page structure, headings, internal linking and content relevance for search visibility.',
      },
      {
        id: 'geo-aeo-readiness',
        name: 'GEO / AEO Readiness',
        description:
          'Improve content clarity and structured information for generative and answer-oriented search discovery; no guaranteed citations or rankings.',
      },
      {
        id: 'cro',
        name: 'Conversion Rate Optimization (CRO)',
        description:
          'Review user journeys, product pages, navigation, mobile usability and conversion friction; test where data and tools allow.',
      },
      {
        id: 'analytics-pixels',
        name: 'Analytics, Pixels & Tracking Setup',
        description:
          'Configure analytics and marketing tracking, including GA4, Meta Pixel and supported events.',
      },
      {
        id: 'retention-flows',
        name: 'Email, WhatsApp & Retention Flows',
        description:
          'Lifecycle communications, abandoned-cart, post-purchase and retention automation.',
      },
      {
        id: 'bfcm-readiness',
        name: 'BFCM & High-traffic Readiness',
        description:
          'Pre-campaign storefront checks, performance review, merchandising readiness and operational preparation.',
      },
    ],
  },
  {
    id: 'branding-creative-presentation',
    code: 'D',
    title: 'Branding, creative & product presentation',
    summary:
      'Visual identity, packaging, 3D product presentation and restrained scroll-led brand storytelling.',
    offerings: [
      {
        id: 'logo-brand-identity',
        name: 'Logo Design & Brand Identity',
        description:
          'Custom logo creation, logo variations, brand marks, typography, colour systems and brand guidelines.',
        featured: true,
      },
      {
        id: 'brand-strategy-direction',
        name: 'Brand Strategy & Visual Direction',
        description:
          'Brand positioning support, visual language, art direction and consistent digital expression.',
      },
      {
        id: 'packaging-unboxing',
        name: 'Packaging & Unboxing Design',
        description:
          'Packaging concepts, structural/visual design direction, labels and branded unboxing experiences.',
      },
      {
        id: 'social-strategy-management',
        name: 'Social Media Strategy & Management',
        description:
          'Content planning, visual consistency, creative direction and social channel management.',
      },
      {
        id: 'social-creatives-campaign',
        name: 'Social Media Creatives & Campaign Design',
        description:
          'Campaign graphics, promotional assets, launch creatives and branded social templates.',
      },
      {
        id: '3d-product-visualisation',
        name: '3D Product Visualisation & Product Enhancement',
        description:
          'Creatively showcase products through 3D renders, realistic product scenes, material/detail close-ups, 360° views, motion-led product reveals and interactive presentations.',
        featured: true,
      },
      {
        id: 'product-photography-direction',
        name: 'Product Photography Direction & Editorial Staging',
        description:
          'Visual direction and staging guidance for product imagery and storefront content; production scope to be confirmed.',
      },
      {
        id: 'motion-scroll-storytelling',
        name: 'Motion Design & Scroll-based Storytelling',
        description:
          'Purposeful motion, micro-interactions, product reveals and scroll-led visual storytelling.',
      },
    ],
  },
  {
    id: 'migration-support-consulting',
    code: 'E',
    title: 'Migration, support & consulting',
    summary:
      'Structured platform transitions, SEO-safe redirects, ongoing store stewardship and agency white-label delivery.',
    offerings: [
      {
        id: 'platform-migration',
        name: 'Platform Migration to Shopify',
        description:
          'Migration from WooCommerce, Magento, Squarespace, Webflow or other supported systems, with data and SEO migration planning.',
      },
      {
        id: 'seo-redirect-migration',
        name: 'SEO-preserving Redirect & Content Migration',
        description:
          'URL mapping, redirect planning, metadata/content transfer and post-migration checks.',
      },
      {
        id: 'ongoing-support',
        name: 'Ongoing Shopify Support & Store Maintenance',
        description:
          'Store updates, troubleshooting, theme changes, merchandising support and maintenance arrangements.',
      },
      {
        id: 'store-management',
        name: 'Shopify Store Management',
        description:
          'Support for storefront content, banners, collections, product presentation and operational updates.',
      },
      {
        id: 'technical-consultation',
        name: 'Technical Consultation & Store Audits',
        description:
          'Platform, theme, app-stack, performance and implementation recommendations.',
      },
      {
        id: 'whitelabel-partnerships',
        name: 'White-label Development & Agency Partnerships',
        description:
          'Technical delivery support for design, marketing or development agencies, subject to agreed scope and NDA.',
      },
      {
        id: 'launch-qa',
        name: 'Store Launch & Quality Assurance',
        description:
          'Responsive checks, functional testing, content review and launch preparation.',
      },
    ],
  },
  {
    id: 'ai-automation-specialist',
    code: 'F',
    title: 'AI, automation & specialist commerce workflows',
    summary:
      'Guided discovery, catalogue automation, native bundles and permissioned storefront data connections.',
    offerings: [
      {
        id: 'ai-personal-shopper',
        name: 'AI Personal Shopper & Guided Quiz',
        description:
          'Guided product discovery, recommendation quizzes, shade/size matching or bundle suggestions.',
      },
      {
        id: 'cart-recovery-retention',
        name: 'Cart Recovery & Customer Retention Automation',
        description:
          'Behaviour-triggered recovery and retention journeys across supported messaging platforms.',
      },
      {
        id: 'shopify-mcp-connections',
        name: 'Shopify MCP & Storefront Data Connections',
        description:
          'Secure connections between Shopify data and supported AI tools or business systems, with permission and data controls.',
      },
      {
        id: 'automated-support-ops',
        name: 'Automated Customer Support & Order Operations',
        description:
          'Automated order-status responses, return/exchange triage and operational alerts.',
      },
      {
        id: 'dynamic-catalog-automation',
        name: 'Dynamic Catalog & Variant Automation',
        description:
          'Bulk product data workflows, metafield enrichment, supplier feed sync and variant catalogue management.',
      },
      {
        id: 'large-variant-engineering',
        name: 'Large Variant Catalogue Engineering',
        description:
          'Custom product selection and catalogue workflows for complex variant structures, subject to Shopify platform constraints.',
      },
      {
        id: 'custom-native-cart-bundles',
        name: 'Custom Native Cart, Bundles & Upsells',
        description:
          'Native/custom cart interactions, bundle builders, progress indicators and cross-sell experiences.',
        featured: true,
      },
      {
        id: 'custom-analytics-server-tracking',
        name: 'Custom Analytics & Server-side Tracking',
        description:
          'Advanced event measurement and server-side tracking where platform, privacy and consent requirements permit.',
      },
      {
        id: 'client-project-portal',
        name: 'Client Project Portal & Delivery Workflow',
        description:
          'Project status, asset handoff and delivery tracking solutions where included in the engagement.',
      },
    ],
  },
]

export const TOTAL_SERVICE_COUNT = SERVICE_FAMILIES.reduce(
  (sum, fam) => sum + fam.offerings.length,
  0
)
