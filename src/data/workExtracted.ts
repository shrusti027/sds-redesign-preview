export interface ExtractedWorkItem {
  slug: string
  index: string
  title: string
  brand: string
  category: string
  description: string
  image: string
  clipUrl: string
  videoUrl: string
  tags: string[]
  tech: string[]
  liveUrl: string
  featured: boolean
  hasClip: boolean
  source: string
}

export const EXTRACTED_WORK_CATEGORIES: string[] = [
  "All",
  "Framer & Digital",
  "Home & Garden",
  "Fashion",
  "Jewelry",
  "Beauty",
  "Food & Beverage",
  "Sports & Outdoors",
  "Specialty Retail",
  "Health & Wellness"
]

export const EXTRACTED_WORK_ITEMS: ExtractedWorkItem[] = [
  {
    "slug": "trivana-experiences",
    "index": "01",
    "title": "Trivana Experiences",
    "brand": "Trivana",
    "category": "Framer & Digital",
    "description": "An atmospheric digital home for Trivana's 7-day curated reset in Thailand\u2014balancing editorial letter-style storytelling, five experience pillars and a focused application flow.",
    "image": "https://framerusercontent.com/images/0JHBgHYExKUmt11xakNFK3r0.png?width=2816&height=1536",
    "clipUrl": "",
    "videoUrl": "",
    "tags": [
      "Editorial Narrative",
      "Retreat Flagship"
    ],
    "tech": [
      "Framer",
      "Responsive Typography",
      "Application Flow"
    ],
    "liveUrl": "https://lucky-basis-277475.framer.app/",
    "featured": true,
    "hasClip": false,
    "source": "Framer Studio Showcase"
  },
  {
    "slug": "odette-collective",
    "index": "02",
    "title": "Odette Collective - Antiques & Furnishings",
    "brand": "Odette Collective",
    "category": "Home & Garden",
    "description": "Odette Collective offers a curated collection of artwork, furnishings, antiques and objects. Our storefront is located in the Pepper Place area of Birmingham, Alabama.",
    "image": "https://www.shopifydevstudio.com/work-assets/odette_collective-hero.webp",
    "clipUrl": "https://www.shopifydevstudio.com/work-assets/odette_collective-clip.webp",
    "videoUrl": "",
    "tags": [
      "Antiques",
      "Interior Design"
    ],
    "tech": [
      "Shopify",
      "Editorial UX",
      "Custom Collections"
    ],
    "liveUrl": "https://odettecollective.com/",
    "featured": true,
    "hasClip": true,
    "source": "shopifydevstudio.com / work-assets"
  },
  {
    "slug": "alva",
    "index": "03",
    "title": "Alva - Custom Window Coverings",
    "brand": "Alva",
    "category": "Home & Garden",
    "description": "The better way to shop for custom window coverings. Buy custom roman shades, roller shades, & wood blinds online, without the traditional markup. Alva makes online custom windo",
    "image": "https://www.shopifydevstudio.com/work-assets/helloalva-hero.webp",
    "clipUrl": "https://www.shopifydevstudio.com/work-assets/helloalva-clip.webp",
    "videoUrl": "",
    "tags": [
      "Architectural",
      "Custom Shades"
    ],
    "tech": [
      "Shopify Plus",
      "Custom Sizing",
      "Free Swatches UX"
    ],
    "liveUrl": "https://helloalva.com/",
    "featured": true,
    "hasClip": true,
    "source": "shopifydevstudio.com / work-assets"
  },
  {
    "slug": "the-future-kept",
    "index": "04",
    "title": "The Future Kept - Home & Lifestyle",
    "brand": "The Future Kept",
    "category": "Home & Garden",
    "description": "The Future Kept is a collection of responsibly crafted and ethically sourced products for your home, and living a more eco-conscious lifestyle. From the coast of England, we collab",
    "image": "https://www.shopifydevstudio.com/work-assets/thefuturekept-hero.webp",
    "clipUrl": "https://www.shopifydevstudio.com/work-assets/thefuturekept-clip.webp",
    "videoUrl": "",
    "tags": [
      "Homeware",
      "Ethical Living"
    ],
    "tech": [
      "Shopify",
      "Editorial Layout",
      "Mobile First"
    ],
    "liveUrl": "https://thefuturekept.pro/",
    "featured": true,
    "hasClip": true,
    "source": "shopifydevstudio.com / work-assets"
  },
  {
    "slug": "alewine-pottery",
    "index": "05",
    "title": "Alewine Pottery - Handcrafted Ceramics",
    "brand": "Alewine Pottery",
    "category": "Home & Garden",
    "description": "Functional, handcrafted pottery from the Alewine family in Gatlinburg, TN. Selection of mugs, vases, bowls and more available online.",
    "image": "https://www.shopifydevstudio.com/work-assets/alewinepottery-hero.webp",
    "clipUrl": "https://www.shopifydevstudio.com/work-assets/alewinepottery-clip.webp",
    "videoUrl": "",
    "tags": [
      "Handcrafted",
      "Pottery"
    ],
    "tech": [
      "Shopify",
      "Artisan Storytelling",
      "Clean UX"
    ],
    "liveUrl": "https://alewinepottery.net/",
    "featured": true,
    "hasClip": true,
    "source": "shopifydevstudio.com / work-assets"
  },
  {
    "slug": "gant-egypt",
    "index": "06",
    "title": "GANT Egypt - Menswear & Womenswear",
    "brand": "GANT Egypt",
    "category": "Fashion",
    "description": "Discover the latest men\u2019s clothing & accessories at GANT Egypt. Shop shirts, polos, knitwear & more with seasonal offers and exclusive deals online.",
    "image": "https://www.shopifydevstudio.com/work-assets/gant_eg-hero.webp",
    "clipUrl": "https://www.shopifydevstudio.com/work-assets/gant_eg-clip.webp",
    "videoUrl": "",
    "tags": [
      "Global Brand",
      "Luxury Apparel"
    ],
    "tech": [
      "Shopify",
      "Seasonal Lookbooks",
      "Localized UX"
    ],
    "liveUrl": "https://gant.eg/",
    "featured": true,
    "hasClip": true,
    "source": "shopifydevstudio.com / work-assets"
  },
  {
    "slug": "decabana",
    "index": "07",
    "title": "DECABANA - Designer Women's Fashion",
    "brand": "DECABANA",
    "category": "Fashion",
    "description": "Shop Joseph Ribkoff and Frank Lyman women's fashion at DECABANA, Montr\u00e9al's authorized retailer. Weekly arrivals to elevate your style.",
    "image": "https://www.shopifydevstudio.com/work-assets/decabana-hero.webp",
    "clipUrl": "https://www.shopifydevstudio.com/work-assets/decabana-clip.webp",
    "videoUrl": "",
    "tags": [
      "Designer Fashion",
      "Montreal"
    ],
    "tech": [
      "Shopify",
      "Collection Merchandising",
      "Responsive"
    ],
    "liveUrl": "https://decabana.com/",
    "featured": true,
    "hasClip": true,
    "source": "shopifydevstudio.com / work-assets"
  },
  {
    "slug": "jdc-luxury",
    "index": "08",
    "title": "JDC Luxury - Menswear Storefront",
    "brand": "JDC Luxury",
    "category": "Fashion",
    "description": "Clothing (Brand) Lucir bien Nunca hab\u00eda sido tan F\u00e1cil \ud83d\udc8e\ud83d\ude0e Env\u00edos a todo el pa\u00eds \ud83d\ude9a servicio contra entrega \ud83d\udd12 visita nuestra p\u00e1gina web y luce incre\u00edble hoy mismo.",
    "image": "https://www.shopifydevstudio.com/work-assets/jdchouse-hero.webp",
    "clipUrl": "https://www.shopifydevstudio.com/work-assets/jdchouse-clip.webp",
    "videoUrl": "",
    "tags": [
      "Luxury Streetwear",
      "Menswear"
    ],
    "tech": [
      "Shopify",
      "Dark Mode Hero",
      "Spanish UX"
    ],
    "liveUrl": "https://jdchouse.com/",
    "featured": true,
    "hasClip": true,
    "source": "shopifydevstudio.com / work-assets"
  },
  {
    "slug": "iammi",
    "index": "09",
    "title": "iAMMI - Vintage & Custom Fashion",
    "brand": "iAMMI",
    "category": "Fashion",
    "description": "Online Destination for your one of a kind vintage and custom pieces. women clothing , accessories , ect.",
    "image": "https://www.shopifydevstudio.com/work-assets/shopiammi-hero.webp",
    "clipUrl": "https://www.shopifydevstudio.com/work-assets/shopiammi-clip.webp",
    "videoUrl": "",
    "tags": [
      "Vintage Boutique",
      "Custom Pieces"
    ],
    "tech": [
      "Shopify",
      "Editorial Boutique",
      "Visual Hierarchy"
    ],
    "liveUrl": "https://shopiammi.com/",
    "featured": true,
    "hasClip": true,
    "source": "shopifydevstudio.com / work-assets"
  },
  {
    "slug": "simply-rosa",
    "index": "10",
    "title": "Simply Rosa - UK Fashion Boutique",
    "brand": "Simply Rosa",
    "category": "Fashion",
    "description": "Shop authentic Zara dresses, coats & tops, new with tags, from UK family-run Simply Rosa. 15% off your first order & free UK delivery over \u00a350.",
    "image": "https://www.shopifydevstudio.com/work-assets/simplyrosastore-hero.webp",
    "clipUrl": "https://www.shopifydevstudio.com/work-assets/simplyrosastore-clip.webp",
    "videoUrl": "",
    "tags": [
      "UK Retail",
      "Apparel"
    ],
    "tech": [
      "Shopify",
      "Collection Curation",
      "Mobile Checkout"
    ],
    "liveUrl": "https://simplyrosastore.co.uk/",
    "featured": true,
    "hasClip": true,
    "source": "shopifydevstudio.com / work-assets"
  },
  {
    "slug": "o-acess-rio",
    "index": "11",
    "title": "O Acess\u00f3rio - Jewelry & Accessories",
    "brand": "O Acess\u00f3rio",
    "category": "Jewelry",
    "description": "Descubra joias e acess\u00f3rios femininos elegantes: an\u00e9is, colares, brincos e pulseiras dourados, prateados e \u00f4nix.",
    "image": "https://www.shopifydevstudio.com/work-assets/oacessorio-hero.webp",
    "clipUrl": "https://www.shopifydevstudio.com/work-assets/oacessorio-clip.webp",
    "videoUrl": "",
    "tags": [
      "Gold & Silver",
      "Brazil"
    ],
    "tech": [
      "Shopify",
      "Portuguese UX",
      "Finish Swatches"
    ],
    "liveUrl": "https://oacessorio.com.br/",
    "featured": true,
    "hasClip": true,
    "source": "shopifydevstudio.com / work-assets"
  },
  {
    "slug": "ma-petite-cor-e",
    "index": "12",
    "title": "Ma Petite Cor\u00e9e - K-Beauty & Lifestyle",
    "brand": "Ma Petite Cor\u00e9e",
    "category": "Beauty",
    "description": "D\u00e9couvrez Ma Petite Cor\u00e9e, votre boutique K-beauty : cosm\u00e9tiques cor\u00e9ens, K-pop et lifestyle. Livraison mondiale depuis S\u00e9oul.",
    "image": "https://www.shopifydevstudio.com/work-assets/mapetitecoree-hero.webp",
    "clipUrl": "https://www.shopifydevstudio.com/work-assets/mapetitecoree-clip.webp",
    "videoUrl": "",
    "tags": [
      "K-Beauty",
      "Skincare"
    ],
    "tech": [
      "Shopify",
      "French Localization",
      "Routine Filters"
    ],
    "liveUrl": "https://mapetitecoree.com/",
    "featured": true,
    "hasClip": true,
    "source": "shopifydevstudio.com / work-assets"
  },
  {
    "slug": "nella-online",
    "index": "13",
    "title": "Nella Online - Restaurant Supply & Hardware",
    "brand": "Nella Online",
    "category": "Food & Beverage",
    "description": "Nella Cutlery Toronto is Canada's leading restaurant equipment and restaurant supply store. Serving foodservice businesses across Canada since 1951.",
    "image": "https://www.shopifydevstudio.com/work-assets/nellaonline-hero.webp",
    "clipUrl": "https://www.shopifydevstudio.com/work-assets/nellaonline-clip.webp",
    "videoUrl": "",
    "tags": [
      "Commercial Equipment",
      "Toronto"
    ],
    "tech": [
      "Shopify Plus",
      "Massive SKU Nav",
      "B2B Specs"
    ],
    "liveUrl": "https://nellaonline.com/",
    "featured": true,
    "hasClip": true,
    "source": "shopifydevstudio.com / work-assets"
  },
  {
    "slug": "low-carb-haven",
    "index": "14",
    "title": "Low Carb Haven - 1,100+ Health SKUs",
    "brand": "Low Carb Haven",
    "category": "Food & Beverage",
    "description": "New Zealand's largest low-carb food store. Over 1,100 keto, gluten-free, sugar-free and high-protein products, with flat rate shipping and honest advice.",
    "image": "https://www.shopifydevstudio.com/work-assets/lowcarbhaven-hero.webp",
    "clipUrl": "https://www.shopifydevstudio.com/work-assets/lowcarbhaven-clip.webp",
    "videoUrl": "",
    "tags": [
      "1,100+ SKUs",
      "New Zealand"
    ],
    "tech": [
      "Shopify",
      "Faceted Search",
      "Repeat Cart UX"
    ],
    "liveUrl": "https://lowcarbhaven.co.nz/",
    "featured": true,
    "hasClip": true,
    "source": "shopifydevstudio.com / work-assets"
  },
  {
    "slug": "ride-the-wind",
    "index": "15",
    "title": "Ride the Wind - Electric Bikes & Mobility",
    "brand": "Ride the Wind",
    "category": "Sports & Outdoors",
    "description": "Established leader on YouTube: We showcase our products, reviews, How-to-videos and our services. Full service store with parts &amp; accessories~Shippi...",
    "image": "https://www.shopifydevstudio.com/work-assets/ridethewind-hero.webp",
    "clipUrl": "https://www.shopifydevstudio.com/work-assets/ridethewind-clip.webp",
    "videoUrl": "",
    "tags": [
      "Electric Mobility",
      "Canada"
    ],
    "tech": [
      "Shopify",
      "Spec Comparison",
      "Video Embeds"
    ],
    "liveUrl": "https://ridethewind.ca/",
    "featured": true,
    "hasClip": true,
    "source": "shopifydevstudio.com / work-assets"
  },
  {
    "slug": "bumpkin-ranchwear",
    "index": "16",
    "title": "Bumpkin Ranchwear - Knives & Western Goods",
    "brand": "Bumpkin Ranchwear",
    "category": "Sports & Outdoors",
    "description": "Shop Bumpkin Ranchwear for handmade cowboy knives, rasp steel knives, leather sheaths, Western goods, and men\u2019s grooming products. Veteran-owned with quality products from American",
    "image": "https://www.shopifydevstudio.com/work-assets/bumpkinranchwear-hero.webp",
    "clipUrl": "https://www.shopifydevstudio.com/work-assets/bumpkinranchwear-clip.webp",
    "videoUrl": "",
    "tags": [
      "Custom Knives",
      "Leathercraft"
    ],
    "tech": [
      "Shopify",
      "Craft Storytelling",
      "PDP Merchandising"
    ],
    "liveUrl": "https://bumpkinranchwear.com/",
    "featured": true,
    "hasClip": true,
    "source": "shopifydevstudio.com / work-assets"
  },
  {
    "slug": "camden-anime",
    "index": "17",
    "title": "Camden Anime UK - London Collectibles",
    "brand": "Camden Anime",
    "category": "Specialty Retail",
    "description": "Camden Anime UK \u2013 your one-stop anime store in London! Shop authentic PVC figures, Nendoroids, action figures, anime clothing & accessories. Visit our Camden Market store or en",
    "image": "https://www.shopifydevstudio.com/work-assets/camdenanime-hero.webp",
    "clipUrl": "https://www.shopifydevstudio.com/work-assets/camdenanime-clip.webp",
    "videoUrl": "",
    "tags": [
      "Collectibles",
      "London"
    ],
    "tech": [
      "Shopify",
      "Pre-Order Catalog",
      "Collector UX"
    ],
    "liveUrl": "https://camdenanime.co.uk/",
    "featured": true,
    "hasClip": true,
    "source": "shopifydevstudio.com / work-assets"
  },
  {
    "slug": "zulus-games",
    "index": "18",
    "title": "Zulus Games - Tabletop Retail & Dining",
    "brand": "Zulus Games",
    "category": "Specialty Retail",
    "description": "Zulu\u2019s is a community-oriented board game restaurant and retailer, proudly serving delicious food, local tap beers and ciders, and all your gaming needs. Join us for your adventure",
    "image": "https://www.shopifydevstudio.com/work-assets/zulusgames-hero.webp",
    "clipUrl": "https://www.shopifydevstudio.com/work-assets/zulusgames-clip.webp",
    "videoUrl": "",
    "tags": [
      "Board Games",
      "US Retail"
    ],
    "tech": [
      "Shopify",
      "Inventory Filtering",
      "Local Events"
    ],
    "liveUrl": "https://zulusgames.com/",
    "featured": true,
    "hasClip": true,
    "source": "shopifydevstudio.com / work-assets"
  },
  {
    "slug": "deux-par-deux",
    "index": "19",
    "title": "Deux par Deux - Kids & Baby Apparel",
    "brand": "Deux par Deux",
    "category": "Fashion",
    "description": "The best baby and children's clothing store in Canada! Designed in Montreal. High quality clothing; shop online today! Free shipping and free return*.",
    "image": "https://www.shopifydevstudio.com/work-assets/deuxpardeux-hero.webp",
    "clipUrl": "",
    "videoUrl": "",
    "tags": [
      "Childrenswear",
      "Montreal"
    ],
    "tech": [
      "Shopify Plus",
      "Multi-Season Catalog",
      "Sizing UX"
    ],
    "liveUrl": "https://deuxpardeux.com/",
    "featured": true,
    "hasClip": false,
    "source": "shopifydevstudio.com / work-assets"
  },
  {
    "slug": "execopsnc",
    "index": "20",
    "title": "ExecOpsNC - Tactical & Outdoor Gear",
    "brand": "ExecOpsNC",
    "category": "Sports & Outdoors",
    "description": "Practical gear for the range and the field. ExecOpsNC offers hunting, shooting, training, and outdoor products selected around real-world experience.",
    "image": "https://www.shopifydevstudio.com/work-assets/execopsnc-hero.webp",
    "clipUrl": "",
    "videoUrl": "",
    "tags": [
      "Outdoor Gear",
      "Tactical"
    ],
    "tech": [
      "Shopify",
      "Category Taxonomy",
      "Field Catalog"
    ],
    "liveUrl": "https://execopsnc.com/",
    "featured": true,
    "hasClip": false,
    "source": "shopifydevstudio.com / work-assets"
  },
  {
    "slug": "fleshlight-se",
    "index": "21",
    "title": "Fleshlight Sweden - Localized D2C Flagship",
    "brand": "Fleshlight SE",
    "category": "Health & Wellness",
    "description": "Fleshlight\u00ae Official Store. Fleshlight\u00ae is the #1 Male Sex Toy in the World.",
    "image": "https://www.shopifydevstudio.com/work-assets/fleshlight_se-hero.webp",
    "clipUrl": "https://www.shopifydevstudio.com/work-assets/fleshlight_se-clip.webp",
    "videoUrl": "",
    "tags": [
      "Nordic D2C",
      "Localized"
    ],
    "tech": [
      "Shopify",
      "Multi-Region UX",
      "Conversion Funnel"
    ],
    "liveUrl": "https://fleshlight.se/",
    "featured": true,
    "hasClip": true,
    "source": "shopifydevstudio.com / work-assets"
  },
  {
    "slug": "death-wish-coffee",
    "index": "22",
    "title": "Death Wish Coffee - Bold Brews",
    "brand": "Death Wish Coffee",
    "category": "Food & Beverage",
    "description": "World's strongest coffee with subscription model and brewing guides integration.",
    "image": "https://cdn.builder.io/api/v1/image/assets%2F18655d8613064687a43655fcf3963c51%2Fd3ccfd7f90bb40bba243ccf3e66ecd5d?format=webp&width=1280",
    "clipUrl": "",
    "videoUrl": "",
    "tags": [
      "Subscription Model",
      "Strong Coffee"
    ],
    "tech": [
      "Shopify Plus",
      "Subscription Engine",
      "Brewing Guides"
    ],
    "liveUrl": "https://deathwishcoffee.com/",
    "featured": false,
    "hasClip": false,
    "source": "shopifydevstudio.com / portfolio"
  },
  {
    "slug": "outdoor-voices",
    "index": "23",
    "title": "Outdoor Voices - Athletic Wear",
    "brand": "Outdoor Voices",
    "category": "Fashion",
    "description": "Community-driven athletic wear brand with social fitness integration and local event features.",
    "image": "https://cdn.builder.io/api/v1/image/assets%2F18655d8613064687a43655fcf3963c51%2F46ff449fe2264a32bcc421ec79f0fb81?format=webp&width=1280",
    "clipUrl": "",
    "videoUrl": "https://player.vimeo.com/video/678912345?autoplay=1&loop=1&muted=1",
    "tags": [
      "Community Focus",
      "Athletic Wear"
    ],
    "tech": [
      "Shopify Plus",
      "Community Features",
      "Event API"
    ],
    "liveUrl": "https://outdoorvoices.com/",
    "featured": false,
    "hasClip": false,
    "source": "shopifydevstudio.com / portfolio"
  },
  {
    "slug": "daily-harvest",
    "index": "24",
    "title": "Daily Harvest - Superfood Delivery",
    "brand": "Daily Harvest",
    "category": "Food & Beverage",
    "description": "Superfood delivery service with nutritional tracking and meal planning tools.",
    "image": "https://cdn.builder.io/api/v1/image/assets%2F18655d8613064687a43655fcf3963c51%2Fbaba4c9c65ac4e99a9cd8353423de404?format=webp&width=800",
    "clipUrl": "",
    "videoUrl": "",
    "tags": [
      "Superfood",
      "Meal Planning"
    ],
    "tech": [
      "Shopify Plus",
      "Nutrition API",
      "Meal Planner"
    ],
    "liveUrl": "https://daily-harvest.com/",
    "featured": false,
    "hasClip": false,
    "source": "shopifydevstudio.com / portfolio"
  },
  {
    "slug": "pura-vida",
    "index": "25",
    "title": "Pura Vida - Artisan Jewelry",
    "brand": "Pura Vida",
    "category": "Jewelry",
    "description": "Handcrafted jewelry with charity partnerships and artisan story integration.",
    "image": "https://cdn.builder.io/api/v1/image/assets%2F18655d8613064687a43655fcf3963c51%2F536d0ae12a9a4a46b044b3bd7a6a5923?format=webp&width=1280",
    "clipUrl": "",
    "videoUrl": "https://player.vimeo.com/video/789012456?autoplay=1&loop=1&muted=1",
    "tags": [
      "Artisan Crafted",
      "Charity Partnership"
    ],
    "tech": [
      "Shopify Plus",
      "Charity Integration",
      "Artisan Stories"
    ],
    "liveUrl": "https://puravidabracelets.com/",
    "featured": false,
    "hasClip": false,
    "source": "shopifydevstudio.com / portfolio"
  },
  {
    "slug": "bombas",
    "index": "26",
    "title": "Bombas - Comfort Socks",
    "brand": "Bombas",
    "category": "Fashion",
    "description": "Comfort-focused socks with social impact tracking and donation matching program.",
    "image": "https://cdn.builder.io/api/v1/image/assets%2Fe3a704dc325d4c328aee5dc050d03764%2F74949d852c074bc4b57ff0fff3c297ee?format=webp&width=800",
    "clipUrl": "",
    "videoUrl": "",
    "tags": [
      "Social Impact",
      "Comfort Technology"
    ],
    "tech": [
      "Shopify Plus",
      "Impact Tracking",
      "Donation System"
    ],
    "liveUrl": "https://bombas.com/",
    "featured": false,
    "hasClip": false,
    "source": "shopifydevstudio.com / portfolio"
  },
  {
    "slug": "mejuri",
    "index": "27",
    "title": "Mejuri - Fine Jewelry",
    "brand": "Mejuri",
    "category": "Jewelry",
    "description": "Fine jewelry brand with virtual try-on technology and personalization features.",
    "image": "https://cdn.builder.io/api/v1/image/assets%2F18655d8613064687a43655fcf3963c51%2Fd909e91b354a4c56981710883340e7e2?format=webp&width=800",
    "clipUrl": "",
    "videoUrl": "https://player.vimeo.com/video/456789123?autoplay=1&loop=1&muted=1",
    "tags": [
      "Virtual Try-On",
      "Fine Jewelry"
    ],
    "tech": [
      "Shopify Plus",
      "AR Technology",
      "Luxury Experience"
    ],
    "liveUrl": "https://mejuri.com/",
    "featured": true,
    "hasClip": false,
    "source": "shopifydevstudio.com / portfolio"
  },
  {
    "slug": "warby-parker",
    "index": "28",
    "title": "Warby Parker - Eyewear Revolution",
    "brand": "Warby Parker",
    "category": "Fashion",
    "description": "Affordable designer eyewear with virtual try-on and home try-on program.",
    "image": "https://cdn.builder.io/api/v1/image/assets%2Fe3a704dc325d4c328aee5dc050d03764%2Fb1dbcacf16f54c05997a0ae856630d68?format=webp&width=800",
    "clipUrl": "",
    "videoUrl": "https://player.vimeo.com/video/012345789?autoplay=1&loop=1&muted=1",
    "tags": [
      "Virtual Try-On",
      "Home Try-On"
    ],
    "tech": [
      "Shopify Plus",
      "AR Technology",
      "Try-On Program"
    ],
    "liveUrl": "https://warbyparker.com/",
    "featured": true,
    "hasClip": false,
    "source": "shopifydevstudio.com / portfolio"
  },
  {
    "slug": "glossier",
    "index": "29",
    "title": "Glossier - Beauty Community",
    "brand": "Glossier",
    "category": "Beauty",
    "description": "Community-driven beauty brand with user-generated content and skincare diagnostics.",
    "image": "https://cdn.builder.io/api/v1/image/assets%2Fe3a704dc325d4c328aee5dc050d03764%2F925b231ab1bf4c45aa302d09fe61667a?format=webp&width=800",
    "clipUrl": "",
    "videoUrl": "",
    "tags": [
      "Community Driven",
      "User Generated"
    ],
    "tech": [
      "Shopify Plus",
      "Community Platform",
      "Skin Diagnostics"
    ],
    "liveUrl": "https://glossier.com/",
    "featured": false,
    "hasClip": false,
    "source": "shopifydevstudio.com / portfolio"
  },
  {
    "slug": "ritual",
    "index": "30",
    "title": "Ritual - Smart Vitamins",
    "brand": "Ritual",
    "category": "Health & Wellness",
    "description": "Science-backed vitamins with ingredient transparency and health tracking integration.",
    "image": "https://cdn.builder.io/api/v1/image/assets%2Fe3a704dc325d4c328aee5dc050d03764%2Fcff9690ccdaf4822b5df5f145edd9901?format=webp&width=800",
    "clipUrl": "",
    "videoUrl": "https://player.vimeo.com/video/234567901?autoplay=1&loop=1&muted=1",
    "tags": [
      "Science-Backed",
      "Transparency"
    ],
    "tech": [
      "Shopify Plus",
      "Health Tracking",
      "Ingredient Database"
    ],
    "liveUrl": "https://ritual.com/",
    "featured": false,
    "hasClip": false,
    "source": "shopifydevstudio.com / portfolio"
  },
  {
    "slug": "kotn",
    "index": "31",
    "title": "Kotn - Sustainable Fashion",
    "brand": "Kotn",
    "category": "Fashion",
    "description": "A premium Egyptian cotton fashion brand that champions sustainable manufacturing. The site features immersive storytelling about their supply chain, impact tracking dashboards, and interactive product customization tools that helped increase customer engagement by showcasing their commitment to ethical fashion.",
    "image": "https://cdn.builder.io/api/v1/image/assets%2F18655d8613064687a43655fcf3963c51%2Fedcb8435931f44eb9b505c05d6b5320b?format=webp&width=1280",
    "clipUrl": "",
    "videoUrl": "https://player.vimeo.com/video/847503258?autoplay=1&loop=1&muted=1",
    "tags": [
      "Sustainable Fashion",
      "Story-driven"
    ],
    "tech": [
      "Shopify Plus",
      "Custom Apps",
      "Mobile First"
    ],
    "liveUrl": "https://kotn.com/",
    "featured": true,
    "hasClip": false,
    "source": "shopifydevstudio.com / portfolio"
  },
  {
    "slug": "burrow",
    "index": "32",
    "title": "Burrow - Modular Furniture",
    "brand": "Burrow",
    "category": "Home & Garden",
    "description": "Modern furniture brand specializing in modular, easy-to-assemble pieces. The website offers sophisticated 3D room visualization tools, drag-and-drop furniture configuration, AR placement features, and detailed assembly guides that simplified the furniture buying experience.",
    "image": "https://cdn.builder.io/api/v1/image/assets%2F18655d8613064687a43655fcf3963c51%2Ff76df5449ec447f1802e2eb11a4f74cc?format=webp&width=800",
    "clipUrl": "",
    "videoUrl": "https://player.vimeo.com/video/736275204?autoplay=1&loop=1&muted=1",
    "tags": [
      "3D Visualization",
      "Modular Design"
    ],
    "tech": [
      "Shopify Plus",
      "3D Technology",
      "Custom Builder"
    ],
    "liveUrl": "https://burrow.com/",
    "featured": false,
    "hasClip": false,
    "source": "shopifydevstudio.com / portfolio"
  },
  {
    "slug": "rothy-s",
    "index": "33",
    "title": "Rothy's - Sustainable Shoes",
    "brand": "Rothy's",
    "category": "Fashion",
    "description": "Revolutionary footwear brand creating shoes from recycled plastic bottles. The website showcases their innovative 3D knitting technology with interactive product visualization, precise size matching algorithms, and virtual try-on features that reduced returns and boosted customer confidence.",
    "image": "https://cdn.builder.io/api/v1/image/assets%2F18655d8613064687a43655fcf3963c51%2Fd4ca22878f6648a8914d31d02e810994?format=webp&width=1280",
    "clipUrl": "",
    "videoUrl": "https://player.vimeo.com/video/743163629?autoplay=1&loop=1&muted=1",
    "tags": [
      "3D Technology",
      "Sustainability"
    ],
    "tech": [
      "Shopify Plus",
      "AR Integration",
      "Custom Quiz"
    ],
    "liveUrl": "https://rothys.com/",
    "featured": false,
    "hasClip": false,
    "source": "shopifydevstudio.com / portfolio"
  },
  {
    "slug": "fenty-beauty",
    "index": "34",
    "title": "Fenty Beauty - Inclusive Beauty",
    "brand": "Fenty Beauty",
    "category": "Beauty",
    "description": "Rihanna's groundbreaking beauty empire that redefined inclusivity in cosmetics. The platform features advanced shade matching AI, virtual try-on experiences, and user-generated content galleries that celebrate diversity, resulting in record-breaking product launches and community engagement.",
    "image": "https://cdn.builder.io/api/v1/image/assets%2F18655d8613064687a43655fcf3963c51%2F65b6338bafb244c19dbffc3a5eb0f08d?format=webp&width=1280",
    "clipUrl": "",
    "videoUrl": "https://player.vimeo.com/video/731423904?autoplay=1&loop=1&muted=1",
    "tags": [
      "Shade Matching",
      "AR Try-On"
    ],
    "tech": [
      "Shopify Plus",
      "AR Technology",
      "Live Chat"
    ],
    "liveUrl": "https://fentybeauty.com/",
    "featured": true,
    "hasClip": false,
    "source": "shopifydevstudio.com / portfolio"
  },
  {
    "slug": "herbivore",
    "index": "35",
    "title": "Herbivore Botanicals - Clean Beauty",
    "brand": "Herbivore",
    "category": "Beauty",
    "description": "Clean beauty pioneer emphasizing ingredient transparency and natural formulations. The site features detailed ingredient sourcing stories, interactive skin analysis quizzes, educational content about clean beauty, and personalized product recommendations based on skin type and concerns.",
    "image": "https://cdn.builder.io/api/v1/image/assets%2F18655d8613064687a43655fcf3963c51%2F8b6ff11188004f2f987b8c3bbeb05763?format=webp&width=800",
    "clipUrl": "",
    "videoUrl": "",
    "tags": [
      "Clean Beauty",
      "Ingredient Focus"
    ],
    "tech": [
      "Shopify",
      "Quiz Integration",
      "Clean Code"
    ],
    "liveUrl": "https://herbivorebotanicals.com/",
    "featured": false,
    "hasClip": false,
    "source": "shopifydevstudio.com / portfolio"
  },
  {
    "slug": "tuft-needle",
    "index": "36",
    "title": "Tuft & Needle - Sleep Innovation",
    "brand": "Tuft & Needle",
    "category": "Home & Garden",
    "description": "Sleep innovation company focused on premium mattresses and sleep optimization. Features an intelligent mattress selector quiz, sleep tracking integration, educational content about sleep science, and a comprehensive trial program that builds customer trust and reduces purchase anxiety.",
    "image": "https://cdn.builder.io/api/v1/image/assets%2F18655d8613064687a43655fcf3963c51%2F949702c24f604351b6197d59ac91fd17?format=webp&width=800",
    "clipUrl": "",
    "videoUrl": "",
    "tags": [
      "Sleep Tech",
      "Quiz Builder"
    ],
    "tech": [
      "Shopify",
      "Sleep Quiz",
      "Trial System"
    ],
    "liveUrl": "https://tuftandneedle.com/",
    "featured": false,
    "hasClip": false,
    "source": "shopifydevstudio.com / portfolio"
  },
  {
    "slug": "triangl",
    "index": "37",
    "title": "Triangl - Designer Swimwear",
    "brand": "Triangl",
    "category": "Fashion",
    "description": "Luxury swimwear brand with virtual fitting technology and seasonal collections.",
    "image": "https://cdn.builder.io/api/v1/image/assets%2Fe3a704dc325d4c328aee5dc050d03764%2Fb519514eaa674de1b183894be58328cd?format=webp&width=800",
    "clipUrl": "",
    "videoUrl": "",
    "tags": [
      "Luxury Swimwear",
      "Virtual Fitting"
    ],
    "tech": [
      "Shopify Plus",
      "AR Fitting",
      "Seasonal Collections"
    ],
    "liveUrl": "https://triangl.com/",
    "featured": true,
    "hasClip": false,
    "source": "shopifydevstudio.com / portfolio"
  },
  {
    "slug": "fashion-nova",
    "index": "38",
    "title": "Fashion Nova - Fast Fashion",
    "brand": "Fashion Nova",
    "category": "Fashion",
    "description": "Trendy fashion with influencer integration and real-time inventory management.",
    "image": "https://cdn.builder.io/api/v1/image/assets%2Fe3a704dc325d4c328aee5dc050d03764%2F18fae872d56b46c4a993bdf2fb7ff6ce?format=webp&width=800",
    "clipUrl": "",
    "videoUrl": "https://player.vimeo.com/video/901234678?autoplay=1&loop=1&muted=1",
    "tags": [
      "Influencer Marketing",
      "Fast Fashion"
    ],
    "tech": [
      "Shopify Plus",
      "Influencer Platform",
      "Real-time Inventory"
    ],
    "liveUrl": "https://fashionnova.com/",
    "featured": false,
    "hasClip": false,
    "source": "shopifydevstudio.com / portfolio"
  },
  {
    "slug": "casper",
    "index": "39",
    "title": "Casper - Sleep Innovation",
    "brand": "Casper",
    "category": "Home & Garden",
    "description": "Revolutionary sleep products with sleep tracking and personalized recommendations.",
    "image": "https://cdn.builder.io/api/v1/image/assets%2Fe3a704dc325d4c328aee5dc050d03764%2F6c1a58fd7160441ea71dd38a3916e374?format=webp&width=800",
    "clipUrl": "",
    "videoUrl": "",
    "tags": [
      "Sleep Technology",
      "Personalization"
    ],
    "tech": [
      "Shopify Plus",
      "Sleep Quiz",
      "Smart Recommendations"
    ],
    "liveUrl": "https://casper.com/",
    "featured": false,
    "hasClip": false,
    "source": "shopifydevstudio.com / portfolio"
  },
  {
    "slug": "chubbies",
    "index": "40",
    "title": "Chubbies - Fun Menswear",
    "brand": "Chubbies",
    "category": "Fashion",
    "description": "Fun men's shorts and apparel with gamified shopping and social sharing features.",
    "image": "https://cdn.builder.io/api/v1/image/assets%2Fe3a704dc325d4c328aee5dc050d03764%2F3f9d694493774c63bdcd12888444ad7e?format=webp&width=800",
    "clipUrl": "",
    "videoUrl": "",
    "tags": [
      "Fun Apparel",
      "Gamification"
    ],
    "tech": [
      "Shopify Plus",
      "Gamification",
      "Social Sharing"
    ],
    "liveUrl": "https://chubbiesshorts.com/",
    "featured": false,
    "hasClip": false,
    "source": "shopifydevstudio.com / portfolio"
  },
  {
    "slug": "patagonia",
    "index": "41",
    "title": "Patagonia - Outdoor Gearr",
    "brand": "Patagonia",
    "category": "Sports & Outdoors",
    "description": "Sustainable outdoor gear with environmental impact tracking and repair guides.",
    "image": "https://cdn.builder.io/api/v1/image/assets%2Fe3a704dc325d4c328aee5dc050d03764%2Fef8620b9e4954c9c8d2a95d1bc542c53?format=webp&width=800",
    "clipUrl": "",
    "videoUrl": "",
    "tags": [
      "Sustainability",
      "Outdoor Performance"
    ],
    "tech": [
      "Shopify Plus",
      "Impact Tracking",
      "Repair Guides"
    ],
    "liveUrl": "https://patagonia.com/",
    "featured": false,
    "hasClip": false,
    "source": "shopifydevstudio.com / portfolio"
  }
]
