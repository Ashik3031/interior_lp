export type CommunityGroup = {
  category: string;
  communities: string[];
};

export const COMMUNITIES_SECTION_COPY = {
  heading: "SERVING DUBAI'S MOST PRESTIGIOUS VILLA COMMUNITIES.",
  description:
    "Whether your villa is in a peaceful family community or one of Dubai's most exclusive residential destinations, Richman Interiors welcomes renovation enquiries across Dubai.",
} as const;

export const FEATURED_COMMUNITIES: string[] = [
  "Jumeirah Park",
  "Arabian Ranches",
  "The Meadows",
  "The Lakes",
  "The Springs",
  "Jumeirah Islands",
  "Dubai Hills Estate",
  "Palm Jumeirah",
  "Emirates Hills",
];

export const ALL_DUBAI_COMMUNITY_GROUPS: CommunityGroup[] = [
  {
    category: "Featured Communities",
    communities: [
      "Dubai Hills Estate",
      "Arabian Ranches",
      "Jumeirah Park",
      "The Meadows",
      "The Lakes",
      "The Springs",
      "Jumeirah Islands",
      "Palm Jumeirah",
      "Emirates Hills",
    ],
  },
  {
    category: "Premium & Waterfront",
    communities: [
      "Jumeirah Bay Island",
      "Pearl Jumeirah",
      "Al Barari",
      "District One (MBR City)",
    ],
  },
  {
    category: "Emaar Communities",
    communities: [
      "Arabian Ranches 1, 2 & 3",
      "The Valley",
      "The Oasis",
    ],
  },
  {
    category: "Golf & Lifestyle Communities",
    communities: [
      "Jumeirah Golf Estates",
      "Victory Heights",
      "DAMAC Hills",
      "DAMAC Hills 2",
      "Sobha Hartland",
    ],
  },
  {
    category: "Family Communities",
    communities: [
      "Mudon",
      "Villanova",
      "Tilal Al Ghaf",
      "Town Square",
      "Al Furjan",
      "Jumeirah Village Circle (JVC)",
      "Jumeirah Village Triangle (JVT)",
      "Motor City",
      "The Sustainable City",
      "Living Legends",
      "Serena",
    ],
  },
  {
    category: "Established Neighbourhoods",
    communities: [
      "Jumeirah 1, 2 & 3",
      "Umm Suqeim",
      "Al Safa",
      "Al Wasl",
      "Al Sufouh",
      "Al Barsha",
      "Mirdif",
      "Nad Al Sheba",
      "Al Mizhar",
      "Al Khawaneej",
    ],
  },
];

export const PROPERTY_TYPE_OPTIONS = [
  { value: "4BR", label: "4BR", featured: true },
  { value: "5BR", label: "5BR", featured: false },
  { value: "6BR", label: "6BR", featured: false },
  { value: "Other", label: "Other", featured: false },
] as const;

export const RENOVATION_SCOPE_OPTIONS = [
  { value: "Full Villa", label: "Full Villa" },
  { value: "Partial Renovation", label: "Partial Renovation" },
] as const;

export const EXPECTED_BUDGET_OPTIONS = [
  "From AED 150,000 (Interior refresh)",
  "AED 300,000 – 600,000 (Full interior renovation)",
  "AED 600,000+ (Luxury or full-scope renovation)",
] as const;

export const PROJECT_TIMELINE_OPTIONS = [
  "Within 1 month",
  "1–3 months",
  "3–6 months",
  "Exploring",
] as const;
