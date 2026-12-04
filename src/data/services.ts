export type RenovationService = {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
};

export type JourneyStep = {
  number: string;
  title: string;
  description: string;
};

export type InvestmentTier = {
  id: string;
  title: string;
  scopeSummary: string;
  priceRange: string;
};

export const RENOVATION_SERVICES: RenovationService[] = [
  {
    number: "01",
    title: "Luxury Living & Dining",
    description:
      "Sophisticated layouts, statement lighting, feature walls and elegant finishes.",
    image: "https://res.cloudinary.com/dugtxybef/image/upload/v1795178756/Warm_Modern_Living_Room_Vignette_uegjn4.png",
    imageAlt:
      "Renovated luxury villa living and dining room with bespoke architectural finishes and statement lighting",
    imageWidth: 1400,
    imageHeight: 933,
  },
  {
    number: "02",
    title: "Designer Kitchen",
    description:
      "Bespoke cabinetry, premium countertops and beautifully integrated functionality.",
    image: "https://res.cloudinary.com/dugtxybef/image/upload/v1795689477/Sunlit_Coastal_Marble_Kitchen_lkprf8.png",
    imageAlt:
      "Custom designer villa kitchen featuring bespoke cabinetry and natural marble countertops",
    imageWidth: 1200,
    imageHeight: 900,
  },
  {
    number: "03",
    title: "Master & Guest Bedrooms",
    description:
      "Personalised bedroom concepts, wardrobes and refined detailing.",
    image: "https://res.cloudinary.com/dugtxybef/image/upload/v1794551212/Warm_leather_rich_walnut_and_soft_brass_light_layered_to_create_a_bedroom_that_feels_calm_and_wxfyvh.jpg",
    imageAlt:
      "Master bedroom suite layered with warm walnut timber, tailored upholstery and soft architectural lighting",
    imageWidth: 1000,
    imageHeight: 1250,
  },
  {
    number: "04",
    title: "Luxury Bathrooms",
    description:
      "Premium surfaces, contemporary fixtures and spa-inspired finishes.",
    image:
      "https://res.cloudinary.com/dugtxybef/image/upload/v1796130129/pexels-essentia-media-2154502099-33529508_-_Copy_ofqpas.jpg",
    imageAlt:
      "Renovated spa-inspired villa bathroom with natural stone surfaces and contemporary fixtures",
    imageWidth: 1000,
    imageHeight: 1250,
  },
  {
    number: "05",
    title: "Custom Joinery & Storage",
    description:
      "Tailor-made wardrobes, cabinetry and functional storage solutions.",
    image:
      "https://res.cloudinary.com/dugtxybef/image/upload/v1796130129/pexels-huy-quang-nguy-n-18652822-6670657_futmzs.jpg",
    imageAlt:
      "Bespoke architectural joinery and custom cabinetry crafted and installed inside a Dubai villa",
    imageWidth: 1000,
    imageHeight: 1250,
  },
  {
    number: "06",
    title: "Flooring, Lighting & Finishing",
    description:
      "Complete finishing details that bring the entire villa together.",
    image:
      "https://res.cloudinary.com/dugtxybef/image/upload/v1796130128/pexels-curtis-adams-1694007-12700440_gbyflg.jpg",
    imageAlt:
      "Refined villa flooring, recessed ceiling lighting and curated architectural finishing details",
    imageWidth: 1400,
    imageHeight: 933,
  },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    number: "01",
    title: "Consultation & Villa Assessment",
    description:
      "We understand your requirements, property layout, lifestyle and renovation vision.",
  },
  {
    number: "02",
    title: "Concept & 3D Design",
    description:
      "Explore proposed layouts, design concepts, materials and visualisations.",
  },
  {
    number: "03",
    title: "Customised Proposal",
    description:
      "Receive a detailed proposal based on your villa's scope, specifications and preferences.",
  },
  {
    number: "04",
    title: "Renovation & Execution",
    description:
      "Move from approved design to coordinated renovation and finishing.",
  },
  {
    number: "05",
    title: "Final Handover",
    description:
      "Enjoy your transformed home, subject to agreed scope and handover standards.",
  },
];

export const BUDGET_SECTION_COPY = {
  heading: "UNDERSTANDING YOUR VILLA RENOVATION INVESTMENT",
  question: "How much does a full 4-bedroom villa renovation cost in Dubai?",
  answerIntro:
    "It depends on the scope, the finishes you choose and the condition of the villa. As a guide:",
  tiers: [
    {
      id: "interior-refresh",
      title: "Interior refresh",
      scopeSummary: "Painting, lighting, flooring, minor joinery",
      priceRange: "from AED 150,000.",
    },
    {
      id: "full-interior",
      title: "Full interior renovation",
      scopeSummary: "Kitchen, bathrooms, flooring, joinery, ceilings, lighting",
      priceRange: "AED 300,000 – 600,000.",
    },
    {
      id: "luxury-full-scope",
      title: "Luxury or full-scope renovation",
      scopeSummary:
        "Layout changes, MEP upgrades, premium materials, external areas",
      priceRange: "AED 600,000+.",
    },
  ] satisfies InvestmentTier[],
  closing:
    "After a free site visit, you get a detailed, itemised proposal, so you know exactly where every dirham goes.",
} as const;
