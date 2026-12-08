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
    email: "info@yaranewyork.com",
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
      image: img("drive/white-suit-emeralds"),
      alt: "Emerald rings and emerald bracelet worn with a white suit",
    },
    {
      title: "Bespoke",
      body: "Start with a stone you love and design a piece that is entirely yours.",
      href: "/bespoke",
      cta: "Start a design",
      image: img("drive/calla-lily-ring"),
      alt: "Pear emerald ring with a diamond swirl resting on a calla lily",
    },
    {
      title: "Client care",
      body: "Sizing, gifting, care and questions. Our team is here to help.",
      href: "/contact",
      cta: "Contact us",
      image: img("drive/yara-box-ring"),
      alt: "Emerald and diamond ring beside an open Yara New York gift box",
    },
  ],

  // Top of the homepage: product video + cross-fading portrait photos (see components/hero-split.tsx).
  hero: {
    // Clips play one after another in this order: short ~3.5s cuts (720x900, no audio, no captions).
    videos: {
      poster: video("hero-diamond").poster,
      clips: [
        { src: video("hero-diamond").src, label: "Diamond and yellow gold multi-shape bracelet turning in the light" },
        { src: video("hero-emerald-heart").src, label: "Heart-shaped emerald and diamond halo ring above Midtown" },
        { src: video("hero-sapphire-ring").src, label: "Oval sapphire and diamond cocktail ring over a New York street" },
        { src: video("hero-ruby-bracelet").src, label: "Ruby and pear-shaped diamond bracelet on the wrist" },
        { src: video("hero-emerald-earrings").src, label: "Emerald, diamond and pearl drop earrings with an emerald ring" },
        { src: video("hero-rainbow-bracelets").src, label: "Four rainbow sapphire tennis bracelets on a green display" },
        { src: video("hero-emerald-toi-et-moi").src, label: "Emerald and diamond toi et moi ring above the city" },
        { src: video("hero-sapphire-bracelets").src, label: "Blue sapphire and diamond bracelets on a display tray" },
        { src: video("hero-rainbow-earrings").src, label: "Rainbow sapphire hoop earrings held up to the light" },
      ],
    },
    photos: [
      { src: img("drive/emerald-drop-earrings"), alt: "Model wearing emerald drop earrings and an emerald riviera necklace" },
      { src: img("drive/emerald-midtown"), alt: "Emerald jewelry worn on a Midtown Manhattan terrace" },
      { src: img("drive/ruby-pearl-earring"), alt: "Ruby, diamond and pearl drop earring in profile" },
      { src: img("yara-site/pearl-drop-earring"), alt: "Diamond and pearl drop earring worn with a cream blazer" },
      { src: img("yara-site/diamond-tennis-bracelet"), alt: "Diamond tennis bracelet on the wrist in warm light" },
      { src: img("yara-site/multi-gem-necklace"), alt: "Multi-gemstone necklace and ring worn with a white top" },
    ],
    eyebrow: "Yara New York",
    title: "Fine jewelry,",
    titleItalic: "made to be worn.",
    body: "Emeralds, sapphires and diamonds set in gold, designed in New York.",
    primary: { href: "/shop", label: "Shop the collection" },
    secondary: { href: "/appointments", label: "Book an appointment" },
  },

  categories: [
    { title: "Rings", image: img("yara-site/emerald-cabochon-ring-stack"), alt: "Stacked cabochon emerald rings in yellow gold worn on the hand" },
    { title: "Necklaces", image: img("drive/emerald-riviera-necklace"), alt: "Emerald riviera necklace worn with a black top" },
    { title: "Bracelets", image: img("yara-site/diamond-pink-bracelet-stack"), alt: "Diamond and pink sapphire bracelets stacked on the wrist" },
    { title: "Earrings", image: img("yara-site/emerald-flower-earring"), alt: "Emerald and diamond flower earring worn in profile" },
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
      image: img("stones/emeralds"),
      alt: "Three-stone oval emerald ring with diamond halos in yellow gold",
    },
    {
      handle: "rubies",
      video: video("ruby-bracelet-spin"), // banner video on the collection page
      title: "Rubies",
      blurb: "Pigeon-blood reds in pear, oval and cushion cuts.",
      query: "ruby",
      image: img("stones/rubies"),
      alt: "Pear-cut ruby ring with diamond halo",
    },
    {
      handle: "aquamarine-and-sapphire",
      title: "Aquamarine & Sapphire",
      blurb: "Every shade of blue, from sea-glass aquamarine to deep royal sapphire.",
      query: "aquamarine OR sapphire",
      image: img("stones/aquamarine-and-sapphire"),
      alt: "Trillion aquamarine ring with diamond swirl",
    },
    {
      handle: "diamonds",
      video: video("diamond-bangle"), // banner video on the collection page
      title: "Diamonds",
      blurb: "Tennis bracelets, solitaires and eternity bands. The forever pieces.",
      query: "diamond",
      image: img("stones/diamonds-bangle"),
      alt: "Diamond bracelet with marquise, pear and emerald-cut diamonds and a yellow gold row",
    },
    {
      handle: "toi-et-moi",
      title: "Toi et Moi",
      blurb: "Two stones, one ring. Our most-gifted design.",
      query: "toi et moi",
      image: img("stones/toi-et-moi"),
      alt: "Yellow diamond and emerald toi et moi ring",
    },
    {
      handle: "statement",
      title: "Statement Pieces",
      blurb: "One-of-a-kind pendants and cocktail rings, made to be noticed.",
      query: "pendant OR cocktail",
      image: img("stones/statement"),
      alt: "Sculptural gold pendant set with a dark green gemstone",
    },
  ],

  collectionsHero: {
    src: img("collections/bracelet-stack"),
    alt: "Emerald, sapphire and diamond bracelets stacked on a lucite stand",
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
    src: img("editorial/emerald-marquise"),
    alt: "Pear-shaped emerald ring with a double diamond halo",
  },

  // "Behind the piece" section: sketch card, then the finished jewel (homepage + Bespoke).
  sketchImage: { src: img("drive/flower-emerald-ring"), alt: "Pear-shaped emerald ring with a diamond halo resting on a pink flower" },
  sketchVideo: { ...video("sketch-to-jewel"), label: "Hand-drawn sketches of Yara rings, necklaces and bracelets shown beside the finished pieces being worn" },

  editorial: {
    src: img("drive/emerald-set"),
    alt: "Emerald drop necklace worn with emerald and diamond rings",
  },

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
    { url: "https://www.instagram.com/reel/Df98KyZulSj/?lqvp=bGlwZDFhOXIxdjlp", label: "Emerald rings stacked on a hand above Midtown", video: { src: "/videos/tile-emerald-midtown.mp4", poster: video("hero").poster } },
    { url: "https://www.instagram.com/reel/DdjmBHeAirK/?jplx=YjI4Zm14ODZvZTVi", label: "Emerald riviera necklace", image: "/images/brand/emerald-necklace.webp" },
    { url: "https://www.instagram.com/reel/DgNYaeyq1Uz/?avpt=N3l5Y2RnZ2hjeTZx", label: "Sapphire and diamond halo bracelet on the wrist", image: img("drive/sapphire-halo-bracelet") },
    { url: "https://www.instagram.com/reel/De19DMpKvE-/?evlk=cTkzNnpxMTM3NmIy", label: "Emerald and diamond halo bracelet", video: { src: "/videos/tile-emerald-bracelet.mp4", poster: video("emerald-bracelet").poster } },
  ] as { url: string; label: string; video?: { src: string; poster: string }; image?: string }[],


  about: {
    team: { src: img("about/team"), alt: "The Yara team at their jewelry show booth" },
    tray: { src: img("about/sourcing-ruby"), alt: "Pear-cut ruby ring with a diamond halo in gold" },
    showcase: { src: img("about/partners-aquamarine"), alt: "Trillion aquamarine ring with a diamond swirl in white gold" },
  },
};
