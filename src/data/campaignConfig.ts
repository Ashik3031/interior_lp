export type PreLaunchCheckItem = {
  id: string;
  label: string;
  status: "pending_client_confirmation" | "verified_from_site";
  note: string;
};

export const COMPANY_INFO = {
  name: "Richman Interiors",
  legalDisplayName: "RichMan Interiors",
  website: "https://richmaninterior.ae",
  email: "info@richmaninterior.ae",
  phoneDisplay: "+971 52 193 4887",
  phoneHref: "tel:+971521934887",
  whatsappNumber: "971521934887",
  whatsappBaseUrl: "https://wa.me/971521934887",
  address:
    "The Tower Plaza Hotel - Office 2004 & 2003A, Sheikh Zayed Rd - Trade Center First, Dubai, United Arab Emirates",
  city: "Dubai",
  country: "AE",
  socials: {
    instagram: "https://www.instagram.com/richmaninteriorsuae/",
    facebook: "https://www.facebook.com/richmaninterior/",
    youtube: "https://www.youtube.com/@RichmanInterior",
  },
} as const;

/**
 * Configurable campaign settings and bracketed/verification-dependent values from PQ.pdf
 * and Landing Pages - Interiors (1).pdf. Confirm each flagged item with the client before ad launch.
 */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const CAMPAIGN_CONFIG = {
  leadEndpoint: process.env.NEXT_PUBLIC_LEAD_API_URL || `${BASE_PATH}/api/leads`,
  // Verified on richmaninterior.ae; confirm campaign-specific usage before launch
  showTrustPoints: true,
  // PQ.pdf Q2: [10–16] weeks, [2–4] weeks, [3–5] weeks, [2–3] weeks
  timelineFullVillaOnSite: "10–16 weeks",
  timelineDesignAndApprovals: "2–4 weeks",
  timelineKitchen: "3–5 weeks",
  timelineBathroom: "2–3 weeks",
  // PQ.pdf Q8: [1]-year workmanship warranty and [waterproofing, for up to X years]
  workmanshipWarrantyYears: 1,
  waterproofingWarrantyPhrase: "extended warranties on waterproofing",
  // PQ.pdf Q7: optional design fee credit clause (set string if applicable, null to omit)
  designFeeCreditClause: null as string | null,
  // Pre-launch confirmation checklist for auditability
  preLaunchChecklist: [
    {
      id: "trust-points",
      label: "Hero trust points",
      status: "pending_client_confirmation",
      note: "Confirm the four campaign trust points in the hero section before launch.",
    },
    {
      id: "pricing-guide",
      label: "Public pricing guide ranges",
      status: "pending_client_confirmation",
      note: "Confirm AED 150,000 / AED 300,000 – 600,000 / AED 600,000+ figures are approved for paid advertising.",
    },
    {
      id: "noc-approvals",
      label: "Developer NOC & authority permits",
      status: "pending_client_confirmation",
      note: "Confirm approval types handled in-house vs. through external consultants.",
    },
    {
      id: "payment-cheque",
      label: "40/30/20/10 payment terms & security cheque",
      status: "pending_client_confirmation",
      note: "Verify milestone percentages and advance-payment security cheque policy.",
    },
    {
      id: "warranty-terms",
      label: "Workmanship & waterproofing warranty durations",
      status: "pending_client_confirmation",
      note: "Confirm 1-year workmanship warranty and extended waterproofing warranty years.",
    },
  ] satisfies PreLaunchCheckItem[],
} as const;

export const HERO_COPY = {
  eyebrow: "LUXURY VILLA RENOVATION IN DUBAI",
  heading: "Your Existing Villa. A Completely New Experience.",
  paragraphs: [
    "Transform your existing villa into a masterpiece of luxury, comfort and timeless design.",
    "Richman Interiors brings together bespoke interior design, premium materials and complete renovation solutions to reimagine your home from floor to ceiling.",
  ],
  trustPoints: [
    "Complete Villa Renovation",
    "Bespoke Luxury Interior Design",
    "Dedicated Project Management",
    "Design-to-Handover Service",
  ],
  formHeading: "LET'S PLAN YOUR VILLA TRANSFORMATION.",
  formDescription:
    "Share a few details to help our team understand your property and renovation requirements.",
  ctaLabel: "BOOK YOUR VILLA CONSULTATION",
} as const;

export const INTRODUCTION_COPY = {
  heading: "YOUR HOME SHOULD REFLECT THE LIFE YOU WANT TO LIVE.",
  paragraphs: [
    "Your villa is more than a property. It is where your family creates memories, where you welcome guests and where you enjoy life's finest moments.",
    "But sometimes, the space you live in no longer reflects the lifestyle you desire.",
  ],
  painPoints: [
    "A living room that needs a more luxurious feel.",
    "An outdated kitchen that deserves a complete transformation.",
    "Bedrooms that lack comfort and character.",
    "Bathrooms that don't feel like a private retreat.",
    "Spaces that no longer match your family's needs.",
  ],
  closing: "It's time to see what your villa could become.",
  ctaLabel: "EXPLORE YOUR VILLA TRANSFORMATION",
} as const;

export const WHY_RICHMAN_COPY = {
  eyebrow: "WHY RICHMAN INTERIORS",
  heading: "ONE INTEGRATED TEAM FROM CONCEPT TO HANDOVER.",
  description:
    "Richman Interiors brings together bespoke interior design, premium materials and complete renovation solutions under one dedicated project structure.",
  pillars: [
    {
      title: "Bespoke Interior Design",
      description:
        "Tailored residential concepts and layouts designed around your family's lifestyle and villa proportions.",
    },
    {
      title: "Premium Materials",
      description:
        "Curated natural stones, timber finishes, sanitaryware and architectural hardware chosen for lasting quality.",
    },
    {
      title: "Complete Renovation Solutions",
      description:
        "Coordinated floor-to-ceiling renovation covering living areas, kitchens, bedrooms, bathrooms, joinery and finishing.",
    },
    {
      title: "Design-to-Handover Service",
      description:
        "A continuous path from initial villa assessment and 3D visualisations through site execution and final handover.",
    },
    {
      title: "Dedicated Project Management",
      description:
        "Structured scheduling and stage-by-stage updates from your project manager throughout execution.",
    },
    {
      title: "Detailed, Itemised Proposals",
      description:
        "Following a free site visit, receive a fixed, itemised proposal based on approved designs and specifications.",
    },
    {
      title: "3D Design Visualisation Before Construction",
      description:
        "Review proposed layouts, material selections and 3D visualisations of your key spaces before construction begins.",
    },
  ],
} as const;

export const FINAL_CTA_COPY = {
  heading: "YOUR DREAM VILLA IS CLOSER THAN YOU THINK.",
  paragraphs: [
    "Let's turn your existing 4-bedroom villa into a home that reflects your taste, lifestyle and aspirations.",
    "Book your private consultation with Richman Interiors today.",
  ],
  ctaLabel: "START MY VILLA TRANSFORMATION",
} as const;
