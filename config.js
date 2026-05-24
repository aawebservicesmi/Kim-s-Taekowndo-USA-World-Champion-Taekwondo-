// ============================================================
// BUSINESS CONFIG — M3 PEST SERVICES
// ============================================================

const CONFIG = {
  // ----------------------------------------------------------
  // THEME
  // ----------------------------------------------------------
  theme: "home_services",

  // ----------------------------------------------------------
  // BUSINESS BASICS
  // ----------------------------------------------------------
  business: {
    name: "M3 Pest Services",
    shortName: "M3",
    tagline: "Reliable Pest Protection for Homes & Businesses",
    description:
      "M3 Pest Services delivers safe, effective, and affordable pest control solutions for residential and commercial properties. From ants and spiders to rodents and termites, our experienced technicians protect what matters most.",
    type: "service",
    founded: "2018",
  },

  // ----------------------------------------------------------
  // COLORS & FONTS
  // ----------------------------------------------------------
  branding: {
    primaryColor: "#1E3A34",
    secondaryColor: "#2F6B5F",
    accentColor: "#9BC53D",
    textDark: "#1B1B1B",
    textLight: "#F5F7F6",
    bgLight: "#F3F7F5",
    fontHeading: "Bebas Neue",
    fontBody: "Lato",
  },

  // ----------------------------------------------------------
  // CONTACT INFO
  // ----------------------------------------------------------
  contact: {
    phone: "(248) 555-0199",
    phoneRaw: "2485550199",
    email: "info@m3pestservices.com",
    address: {
      street: "1450 Business Parkway",
      city: "Rochester Hills",
      state: "MI",
      zip: "48309",
    },
    website: "www.m3pestservices.com",
    mapsEmbed: "",
  },

  // ----------------------------------------------------------
  // HOURS
  // ----------------------------------------------------------
  hours: [
    { days: "Monday – Friday", time: "8 AM – 6 PM" },
    { days: "Saturday", time: "9 AM – 2 PM" },
    { days: "Sunday", time: "Closed" },
  ],

  // ----------------------------------------------------------
  // ASSETS
  // ----------------------------------------------------------
  assets: {
    heroVideo: "",
  },

  // ----------------------------------------------------------
  // PRELOADER
  // ----------------------------------------------------------
  preloader: {
    text: "Preparing your pest-free experience...",
    logoText: "M3",
  },

  // ----------------------------------------------------------
  // NAVIGATION
  // ----------------------------------------------------------
  navigation: [
    { label: "Home", href: "#home", isAnchor: true },
    { label: "Services", href: "#services", isAnchor: true },
    { label: "About", href: "#story", isAnchor: true },
    { label: "Prevention", href: "#experience", isAnchor: true },
    { label: "Contact", href: "#contact", isAnchor: true },
  ],

  // ----------------------------------------------------------
  // HERO SECTION
  // ----------------------------------------------------------
  hero: {
    taglineWords: ["Protecting", "Homes", "From", "Unwanted", "Pests"],
    title: "M3 Pest Services",
    titleEmoji: "🛡️",
    description:
      "Fast, dependable pest control solutions for homes and businesses. We eliminate pests at the source and help prevent them from returning.",
    stats: [
      { number: 5000, label: "Homes Protected" },
      { number: 24, label: "Hour Response Time" },
      { number: 98, label: "Customer Satisfaction %" },
    ],
    primaryBtn: {
      label: "Request Inspection",
      href: "#contact",
    },
    secondaryBtn: {
      label: "View Services",
      href: "#services",
    },
    scrollText: "Scroll to learn more",
  },

  // ----------------------------------------------------------
  // FEATURED SERVICES
  // ----------------------------------------------------------
  featured: {
    enabled: true,
    subtitle: "Our Services",
    heading: "Complete Pest Management Solutions",
    description:
      "From one-time treatments to year-round protection plans, M3 Pest Services keeps your property safe, clean, and pest-free.",
    ctaLabel: "Schedule Service →",
    ctaHref: "#contact",

    items: [
      {
        name: "General Pest Control",
        description:
          "Effective treatment for ants, spiders, roaches, earwigs, and common household pests.",
        badge: "Most Popular",
      },
      {
        name: "Rodent Control",
        description:
          "Comprehensive inspections, exclusion work, trapping, and prevention strategies.",
        badge: "",
      },
      {
        name: "Termite Protection",
        description:
          "Early detection and targeted termite treatments to protect your property investment.",
        badge: "",
      },
      {
        name: "Mosquito Treatments",
        description:
          "Seasonal outdoor treatments to reduce mosquitoes and improve outdoor comfort.",
        badge: "Seasonal Service",
      },
    ],
  },

  // ----------------------------------------------------------
  // EXPERIENCE / PROCESS SECTION
  // ----------------------------------------------------------
  experience: {
    enabled: true,
    subtitle: "Our Process",
    heading: "Smart, Safe, and Effective Pest Control",
    badgeNumber: "01",
    badgeText: "Professional Service",
    imageAlt: "Pest control technician inspecting a home",

    features: [
      {
        icon: "🔍",
        title: "Detailed Inspections",
        description:
          "We identify pest activity, entry points, and problem areas before treatment begins.",
      },
      {
        icon: "🧴",
        title: "Safe Treatments",
        description:
          "Family- and pet-conscious products applied with precision and care.",
      },
      {
        icon: "🚪",
        title: "Prevention First",
        description:
          "We help seal entry points and reduce future infestations.",
      },
      {
        icon: "📅",
        title: "Ongoing Protection",
        description: "Routine maintenance plans keep pests away year-round.",
      },
    ],
  },

  // ----------------------------------------------------------
  // STORY / ABOUT SECTION
  // ----------------------------------------------------------
  story: {
    enabled: true,
    subtitle: "Who We Are",
    heading: "Local Experts You Can Trust",

    paragraphs: [
      "M3 Pest Services was founded with one mission: provide honest, dependable pest control backed by exceptional customer care. We understand how stressful pest problems can be, which is why we focus on fast response times and long-term solutions.",
      "As a locally owned company, we treat every home and business like it's our own. Our team combines industry expertise with modern treatment methods to deliver results you can trust.",
    ],

    quote:
      '"A pest-free property starts with prevention, precision, and professionalism."',

    quoteTranslation:
      "Our goal is simple: solve the problem the right way the first time.",

    pullQuote:
      "We don’t just spray and leave—we build lasting protection plans tailored to every customer.",

    pullQuoteAuthor: "M3 Pest Services Team",

    ctaLabel: "Get a Free Estimate",
    ctaHref: "#contact",
  },

  // ----------------------------------------------------------
  // OFFERINGS / CTA CARDS
  // ----------------------------------------------------------
  offerings: {
    enabled: true,
    subtitle: "How We Help",
    heading: "Residential & Commercial Solutions",

    cards: [
      {
        emoji: "🏠",
        title: "Residential Pest Control",
        body: "Protect your home from insects, rodents, and seasonal pests with customized treatment plans.",
        ctaLabel: "Protect Your Home →",
        ctaHref: "#contact",
      },

      {
        emoji: "🏢",
        title: "Commercial Services",
        body: "Reliable pest management for offices, restaurants, warehouses, and commercial facilities.",
        ctaLabel: "Protect Your Business →",
        ctaHref: "#contact",
      },

      {
        emoji: "🛡️",
        title: "Preventative Maintenance",
        body: "Quarterly and seasonal service plans designed to stop infestations before they begin.",
        ctaLabel: "View Protection Plans →",
        ctaHref: "#contact",
      },
    ],
  },

  // ----------------------------------------------------------
  // REVIEW BANNER
  // ----------------------------------------------------------
  pressQuote: {
    enabled: true,
    quote:
      "Professional, responsive, and effective. M3 solved our pest issue quickly and thoroughly.",
    source: "Verified Local Customer",
    stars: 5,
  },

  // ----------------------------------------------------------
  // SPECIALS / PROMOS
  // ----------------------------------------------------------
  specials: {
    enabled: true,
    emoji: "💲",

    items: [
      {
        label: "Free Inspections",
        detail: "For new customers",
      },
      {
        label: "Quarterly Plans",
        detail: "Starting at $79",
      },
    ],
  },

  // ----------------------------------------------------------
  // FOOTER
  // ----------------------------------------------------------
  footer: {
    tagline: "Professional Pest Control Services Since 2018",
    copyright: "Keeping homes and businesses pest-free.",

    links: [
      { label: "Home", href: "index.html" },
      { label: "Services", href: "#services" },
      { label: "About", href: "#story" },
      { label: "Contact", href: "#contact" },
    ],
  },
};

// ============================================================
// END OF CONFIG
// ============================================================
