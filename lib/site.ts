// Brand media lives in /public (optimized from YARA_assets/):
//   images → /public/images/<section>/*.webp  (max 1200-2560px, served through next/image)
//   videos → /public/videos/*.mp4             (720p H.264, ~2 Mbps, no audio) + posters/*.webp
// Product photos still come from Shopify.

const img = (path: string) => `/images/${path}.webp`;
const video = (name: string) => ({
  src: `/videos/${name}.mp4`,
  poster: `/videos/posters/${name}.webp`,
});

export const site = {
  name: "Yara New York",
  shortName: "Yara",
  tagline: "Fine jewelry, made to be worn.",
  description:
    "Yara New York: emeralds, sapphires and diamonds set in gold. Fine jewelry for everyday and forever.",
  instagram: { handle: "@yaranewyork", url: "https://www.instagram.com/yaranewyork" },

  // Rotating messages in the top bar.
  announcements: [
    { text: "Complimentary overnight FedEx insured delivery on every order", href: "/shop" },
    { text: "Complimentary gemologist certification card with every piece", href: "/stones#certification" },
    { text: "Book a private appointment in New York", href: "/appointments" },
    { text: "Bespoke pieces, designed around your stone", href: "/bespoke" },
  ],

  // From yaranewyork.com/contact. Empty values hide the matching button/link automatically.
  contact: {
    email: "sales@yaranewyork.com",
    phone: "+1 (212) 537 6803",
    whatsapp: "12125376803", // Confirmed on WhatsApp. Digits only with country code, e.g. "12125376803": shows the floating WhatsApp button
    address: ["Suite 802, 580 5th Ave", "New York, NY 10036"],
    hours: [
      ["Monday to Friday", "11am to 6pm"],
      ["Saturday", "8am to 6pm"],
      ["Sunday", "9am to 5pm"],
    ] as [string, string][],
    location: "580 5th Ave, New York, by appointment only",
  },

  // Trade memberships shown as trust marks (logos from yaranewyork.com).
  memberships: [
    { name: "International Colored Gemstone Association", logo: "/images/memberships/ica.png" },
    { name: "Jewelers Board of Trade", logo: "/images/memberships/jbt.png" },
    { name: "Diamond Dealers Club New York", logo: "/images/memberships/ddc.png" },
  ],
  // Shopify products to keep off the website (by handle, the last part of the product URL).
  // They stay in Shopify; setting a product to Draft in Shopify admin hides it as well.
  hiddenProducts: ["3-01-heart-h-si2-gia"],

  // Optional external booking link (Calendly, Acuity, Shopify app…). If empty, /appointments uses the request form.
  bookingUrl: "",

  // Customer care & legal page settings. TODO: confirm with the business (and have legal pages reviewed).
  policy: {
    returnDays: 30, // return window for standard (non-custom) pieces
    updated: "November 24, 2026",
    legalName: "Yara New York", // matches the store name in Shopify
    governingState: "New York",
  },

  // Client reviews ("What our clients say"). Only add real reviews you have permission to publish,
  // e.g. { quote: "...", name: "Sarah M.", role: "Boutique Owner", city: "New York", stars: 5 }.
  // The section stays hidden while this list is empty.
  reviews: [] as { quote: string; name: string; role?: string; city?: string; stars?: number }[],

  // Gemologist certification card: included free with every piece.
  certification: {
    price: "Complimentary",
    title: "Gemologist certification card",
    body: "An independent gemologist examines your piece and issues a signed card detailing the stones, carat weight and gold.",
  },

  // Stats band (homepage story section + About). Items with an empty `value` are hidden.
  stats: [
    { value: "Generations", label: "Of family craftsmanship" },
    { value: "1,000+", label: "Designs in ready stock" },
    { value: "1,000+", label: "Happy clients" },
    { value: "Mumbai · Jaipur", label: "Stones sourced at origin" },
  ],

  services: [
    {
      title: "Book an appointment",
      body: "See pieces in person in New York, or join us for a virtual viewing.",
      href: "/appointments",
      cta: "Book now",
      image: img("home/service-appointment"),
      alt: "Diamond charm necklace worn with a white blazer and gold rings",
    },
    {
      title: "Bespoke",
      body: "Start with a stone you love and design a piece that is entirely yours.",
      href: "/bespoke",
      cta: "Start a design",
      image: img("home/service-bespoke"),
      alt: "Hands wearing emerald and gold rings against a sunlit window",
    },
    {
      title: "Client care",
      body: "Sizing, gifting, care and questions. Our team is here to help.",
      href: "/appointments",
      cta: "Get in touch",
      image: img("home/service-client-care"),
      alt: "Diamond cuff bracelet and pavé ring worn with a white dress",
    },
  ],

  // Homepage banner (components/home-banner.tsx): one list per panel, left to right.
  // Each panel slides through its photos. The first photo of each is the Dec 2026 design (Canva);
  // the other two are the earlier banner photos. Keep all 12 different. Phones show the same
  // single row of four as laptops.
  banner: [
    [
      { src: img("home/banner-emerald-pendant"), alt: "Emerald and diamond pendant on a gold chain, worn with a white shirt" },
      { src: img("yara-site/emerald-bracelet"), alt: "Emerald and diamond bracelet worn with a white top" },
      { src: img("yara-site/ruby-bracelet"), alt: "Ruby and diamond bracelet on the wrist" },
    ],
    [
      { src: img("home/banner-emerald-drop-earring"), alt: "Emerald and diamond drop earring worn in profile" },
      { src: img("yara-site/bracelets-two-wrists"), alt: "Emerald, sapphire and pink sapphire bracelets worn on two wrists" },
      { src: img("yara-site/emerald-flower-earring"), alt: "Emerald and diamond flower earring worn in profile" },
    ],
    [
      { src: img("home/banner-pearl-gem-pendant"), alt: "Pearl and gemstone drop pendant worn with a cream shirt" },
      { src: img("yara-site/diamond-tennis-bracelet"), alt: "Diamond tennis bracelet on the wrist" },
      { src: img("yara-site/pink-bracelet"), alt: "Pink sapphire and diamond bracelet worn with a white top" },
    ],
    [
      { src: img("home/banner-diamond-cuff"), alt: "Diamond cuff bracelet and pavé ring worn with a white dress" },
      { src: img("yara-site/emerald-drop-necklace-hands"), alt: "Emerald drop necklace worn with emerald rings" },
      { src: img("yara-site/multi-gem-necklace"), alt: "Multi-gemstone necklace and ring worn with a white top" },
    ],
  ],

  categories: [
    { title: "Rings", image: img("home/category-rings"), alt: "Three emerald and diamond rings worn on the hand" },
    { title: "Necklaces", image: img("yara-site/necklace-emerald"), alt: "Emerald riviera necklace worn with a white shirt" },
    { title: "Bracelets", image: img("home/category-bracelets"), alt: "Ruby and diamond tennis bracelet on the wrist" },
    { title: "Earrings", image: img("yara-site/earrings-rainbow"), alt: "Rainbow sapphire hoop earring worn in profile" },
  ],

  trust: [
    { title: "Complimentary certification card", icon: "/icons/authenticity_certification.svg" },
    { title: "Overnight FedEx insured delivery", icon: "/icons/free_secure_shipping.svg" },
    { title: "Easy returns & exchange", icon: "/icons/easy_returns_exchange.svg" },
    { title: "Secure payment", icon: "/icons/secure_payment.svg" },
    { title: "Personal client care", icon: "/icons/customer_support.svg" },
  ],

  // "Worn in New York" row: one ring, one bracelet, one necklace. Items with `poster` are videos;
  // items without are photos shown with a slow zoom.
  modelVideos: [
    { ...video("ig-sapphire-midtown"), label: "Sapphire halo ring worn above a Midtown street", caption: "Sapphire, above Midtown" },
    { ...video("ig-ruby-bracelet"), label: "Ruby and diamond tennis bracelet on the wrist", caption: "Ruby, on the wrist" },
    { src: "/images/brand/emerald-necklace.webp", label: "Emerald riviera necklace worn with a white shirt", caption: "The emerald riviera" },
  ] as { src: string; poster?: string; label: string; caption: string }[],

  productVideos: [
    { ...video("product-aquamarine"), label: "Aquamarine and diamond ring in white gold, rotating", caption: "Aquamarine halo" },
    { ...video("product-ruby"), label: "Pear-cut ruby ring with diamond halo, rotating", caption: "Ruby kite" },
  ],

  closeUps: [
    { src: img("collections/ruby-kite-ring"), alt: "Pear-cut ruby ring with diamond halo", caption: "Ruby" },
    { src: img("collections/aquamarine-swirl-ring"), alt: "Trillion aquamarine ring with diamond swirl", caption: "Aquamarine" },
    { src: img("collections/toi-et-moi-ring"), alt: "Yellow diamond and emerald toi et moi ring", caption: "Toi et moi" },
    { src: img("collections/diamond-tennis"), alt: "Diamond tennis bracelet", caption: "Diamond tennis" },
  ],

  // Curated edits shown on /collections. If a Shopify collection with the same handle exists,
  // /collections/<handle> shows that collection; otherwise it falls back to a product search (`query`).
  collections: [
    {
      handle: "emeralds",
      video: video("emerald-bracelet"), // banner video on the collection page
      title: "Emeralds",
      blurb: "Our signature stone: Colombian and Zambian emeralds set in yellow gold.",
      query: "emerald",
      image: img("yara-site/ring-trinity-emerald"),
      alt: "Trinity emerald and diamond halo ring in yellow gold",
    },
    {
      handle: "rubies",
      video: video("ruby-bracelet-spin"), // banner video on the collection page
      title: "Rubies",
      blurb: "Pigeon-blood reds in pear, oval and cushion cuts.",
      query: "ruby",
      image: img("yara-site/ring-ruby-cabochon"),
      alt: "Cabochon ruby ring with a diamond bar in yellow gold",
    },
    {
      handle: "aquamarine-and-sapphire",
      title: "Aquamarine & Sapphire",
      blurb: "Every shade of blue, from sea-glass aquamarine to deep royal sapphire.",
      query: "aquamarine OR sapphire",
      image: img("yara-site/stone-aquamarine-and-sapphire"),
      alt: "Trillion aquamarine ring with diamond swirl",
    },
    {
      handle: "diamonds",
      video: video("diamond-bangle"), // banner video on the collection page
      title: "Diamonds",
      blurb: "Tennis bracelets, solitaires and eternity bands. The forever pieces.",
      query: "diamond",
      image: img("yara-site/stone-diamonds-bangle"),
      alt: "Diamond bracelet with marquise, pear and emerald-cut diamonds and a yellow gold row",
    },
    {
      handle: "toi-et-moi",
      title: "Toi et Moi",
      blurb: "Two stones, one ring. Our most-gifted design.",
      query: "toi et moi",
      image: img("yara-site/ring-toi-et-moi"),
      alt: "Emerald and diamond toi et moi open ring in yellow gold",
    },
    {
      handle: "statement",
      title: "Statement Pieces",
      blurb: "One-of-a-kind pendants and cocktail rings, made to be noticed.",
      query: "pendant OR cocktail",
      image: img("yara-site/ring-three-stone"),
      alt: "Three-stone ring with two emeralds and a yellow diamond in yellow gold",
    },
  ],

  collectionsHero: {
    src: img("yara-site/pink-bracelet"),
    alt: "Pink sapphire and diamond bracelet worn with a white top",
  },

  lookbook: [
    { src: img("model/emerald-choker"), alt: "Model wearing an emerald riviera necklace and emerald earrings" },
    { src: img("model/ruby-bracelet"), alt: "Ruby tennis bracelet and ruby necklace with a white blazer" },
    { src: img("model/emerald-drop"), alt: "Emerald drop pendant with emerald rings" },
    { src: img("model/charm-necklace"), alt: "Diamond charm necklace and cocktail rings" },
    { src: img("model/emerald-pendant-smile"), alt: "Emerald drop pendant and emerald ring" },
    { src: img("model/ruby-riviera"), alt: "Ruby riviera necklace with a white blazer" },
    { src: img("model/emerald-riviera"), alt: "Emerald riviera necklace with emerald rings" },
    { src: img("model/cocktail-rings"), alt: "Diamond cocktail rings and bracelet" },
    { src: img("model/gold-coin"), alt: "Gold coin pendant on a sapphire bead necklace" },
    { src: img("model/pear-pendant"), alt: "Pear-shaped pendant on a diamond chain" },
  ],

  contactImage: {
    src: img("yara-site/custom-piece-coffee"),
    alt: "Two friends over coffee wearing Yara rings and bracelets, with a Yara catalogue",
  },

  // "Behind the piece" section: sketch card, then the finished jewel (homepage + Bespoke).
  sketchImage: { src: img("yara-site/ring-emerald-rose-gold"), alt: "Three emeralds set in a rose gold bar ring" },
  sketchVideo: { ...video("sketch-to-jewel"), label: "Hand-drawn sketches of Yara rings, necklaces and bracelets shown beside the finished pieces being worn" },
  // Homepage version of the same section (Bespoke keeps the sketch video above).
  homeSketch: {
    image: { src: img("home/sketch-our-craft-your-vision"), alt: "Sapphire and diamond ring, half photograph and half pencil sketch, captioned Our Craft and Your Vision", wholeImage: true },
    video: { ...video("sapphire-ring-midtown"), label: "Sapphire and diamond ring worn on a hand high above a Midtown street" },
  },

  // "Inspired by the energy of New York" (homepage): one tall photo on the left,
  // then two stacked on the right (top, bottom).
  editorial: [
    { src: img("home/editorial-new-york-street"), alt: "Model in sunglasses on a New York street wearing a diamond bracelet and gemstone pendant" },
    { src: img("home/editorial-flower-earring"), alt: "Amethyst and diamond flower earring" },
    { src: img("home/editorial-ring"), alt: "Diamond and mother-of-pearl ring worn with a sheer polka-dot sleeve" },
  ],

  lifestyle: [
    { src: img("lifestyle/stacked"), alt: "Stacked rainbow bracelets and gold rings" },
    { src: img("lifestyle/ruby-ring"), alt: "Ruby cluster ring holding a coffee cup" },
    { src: img("lifestyle/brunch"), alt: "Diamond tennis bracelet at brunch" },
    { src: img("lifestyle/sapphire-cluster"), alt: "Sapphire cluster ring holding a glass of rosé" },
    { src: img("lifestyle/midtown-hands"), alt: "Emerald and gold rings above Midtown traffic" },
    { src: img("lifestyle/cafe"), alt: "Diamond bracelet at a café table" },
    { src: img("lifestyle/lunch"), alt: "Emerald ring at lunch" },
    { src: img("lifestyle/spritz"), alt: "Diamond rings and bracelet with a spritz" },
  ],

  // Client photos. Add a `quote` + `name` to each once you have permission to publish real reviews.
  testimonials: [
    { src: img("testimonials/emerald-trio"), alt: "Client wearing an emerald and yellow diamond open ring", caption: "Emerald trio ring", quote: "", name: "" },
    { src: img("testimonials/emerald-marquise"), alt: "Client wearing an emerald marquise halo ring", caption: "Emerald marquise", quote: "", name: "" },
    { src: img("testimonials/solitaire-1"), alt: "Radiant-cut diamond solitaire engagement ring", caption: "Radiant solitaire", quote: "", name: "" },
    { src: img("testimonials/solitaire-2"), alt: "Round diamond solitaire engagement ring with pavé band", caption: "Round solitaire", quote: "", name: "" },
  ],

  packaging: {
    src: img("packaging/gift-box"),
    alt: "Yara gift box tied with a navy ribbon above a New York street",
  },

  // @yaranewyork reels on the homepage. Each tile opens its reel on Instagram.
  // Each tile plays the local `video` (from /public/videos) on loop and links to the exact URL given.
  instagramReels: [
    { url: "https://www.instagram.com/reel/DfFYWMSOL9N/", label: "Emerald rings stacked on a hand above Midtown", video: { src: "/videos/tile-emerald-midtown.mp4", poster: video("hero").poster } },
    { url: "https://www.instagram.com/reel/DfaaQ7FOCE7/", label: "Emerald riviera necklace", image: "/images/brand/emerald-necklace.webp" },
    { url: "https://www.instagram.com/reel/DgNYaeyq1Uz/", label: "Sapphire and diamond halo bracelet on the wrist", image: img("drive/sapphire-halo-bracelet") },
    { url: "https://www.instagram.com/reel/De19DMpKvE-/", label: "Emerald and diamond halo bracelet", video: { src: "/videos/tile-emerald-bracelet.mp4", poster: video("emerald-bracelet").poster } },
  ] as { url: string; label: string; video?: { src: string; poster: string }; image?: string }[],



  about: {
    team: { src: img("about/team"), alt: "The Yara team at their jewelry show booth" },
    tray: { src: img("yara-site/ruby-bracelet"), alt: "Ruby and diamond bracelet on the wrist" },
    showcase: { src: img("yara-site/pink-bracelet-wrist"), alt: "Pink sapphire tennis bracelet on the wrist" },
  },
};
