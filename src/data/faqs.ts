import { CAMPAIGN_CONFIG } from "./campaignConfig";

export type FAQItem = {
  id: string;
  question: string;
  paragraphs: string[];
  bullets?: string[];
  closing?: string;
  note?: string;
  requiresClientConfirmation?: boolean;
};

export const FAQ_SECTION_COPY = {
  eyebrow: "FREQUENTLY ASKED QUESTIONS",
  heading: "ESSENTIAL DETAILS BEFORE YOU BEGIN.",
  description:
    "Clear, transparent answers on timelines, developer approvals, milestone payments, warranties and communities covered across Dubai.",
} as const;

const designVisualisationParagraph = CAMPAIGN_CONFIG.designFeeCreditClause
  ? `Yes. Before any work begins, you review the proposed layouts, material selections and 3D visualisations of your key spaces. Construction only starts after you approve the design, so you know exactly what your villa will look like. ${CAMPAIGN_CONFIG.designFeeCreditClause}`
  : "Yes. Before any work begins, you review the proposed layouts, material selections and 3D visualisations of your key spaces. Construction only starts after you approve the design, so you know exactly what your villa will look like.";

export const FAQS: FAQItem[] = [
  {
    id: "villa-renovation-cost",
    question: "How much does a full 4-bedroom villa renovation cost in Dubai?",
    paragraphs: [
      "It depends on the scope, the finishes you choose and the condition of the villa. As a guide:",
    ],
    bullets: [
      "Interior refresh (painting, lighting, flooring, minor joinery): from AED 150,000.",
      "Full interior renovation (kitchen, bathrooms, flooring, joinery, ceilings, lighting): AED 300,000 – 600,000.",
      "Luxury or full-scope renovation (layout changes, MEP upgrades, premium materials, external areas): AED 600,000+.",
    ],
    closing:
      "After a free site visit, you get a detailed, itemised proposal, so you know exactly where every dirham goes.",
    requiresClientConfirmation: true,
  },
  {
    id: "renovation-duration",
    question: "How long does it take?",
    paragraphs: [
      `A full villa renovation typically takes ${CAMPAIGN_CONFIG.timelineFullVillaOnSite} on site. Allow another ${CAMPAIGN_CONFIG.timelineDesignAndApprovals} beforehand for design and developer approvals. Smaller projects move faster: a kitchen usually takes ${CAMPAIGN_CONFIG.timelineKitchen} and a bathroom ${CAMPAIGN_CONFIG.timelineBathroom}. You get a clear project schedule before work starts, and your project manager keeps you updated at every stage.`,
    ],
  },
  {
    id: "living-during-renovation",
    question: "Can we live in the villa during the renovation?",
    paragraphs: [
      "For a full renovation, we recommend moving out. It's faster, safer, and far more comfortable for your family. If moving out isn't practical, we can phase the work (for example, ground floor first, then upstairs) so you can keep using part of the home. We'll recommend the best approach during the site assessment.",
    ],
  },
  {
    id: "developer-noc-approvals",
    question: "Do you handle developer NOC and approvals?",
    paragraphs: [
      "Yes. We prepare and submit the drawings and documents needed for your developer's NOC (such as Emaar, Nakheel or Dubai Holding) and, where required, the authority permits. We manage the whole process, so you don't have to deal with the paperwork.",
    ],
    requiresClientConfirmation: true,
  },
  {
    id: "final-price-changes",
    question: "Will the final price change once work starts?",
    paragraphs: [
      "Not unless you change the scope. Our proposal is fixed and itemised, based on the approved design and specifications. If you ask for additions or changes during the project, we price them in writing and only go ahead after you approve. There are no hidden costs and no surprise variations.",
    ],
  },
  {
    id: "payment-terms",
    question: "What are the payment terms?",
    paragraphs: [
      "Payments are linked to project milestones, so you only pay as work progresses:",
    ],
    bullets: [
      "40% on signing the contract.",
      "30% at the first agreed project milestone.",
      "20% at the second agreed project milestone.",
      "10% on final handover, after the snagging items are closed.",
    ],
    closing:
      "The milestones are discussed and finalised with you before the project starts, based on your villa's scope and schedule.",
    note: "Your advance payment is fully protected. When you pay the 40% advance, we give you a security cheque for the same amount, so your money is secured from day one.",
    requiresClientConfirmation: true,
  },
  {
    id: "3d-design-before-committing",
    question: "Do I see the 3D design before committing?",
    paragraphs: [designVisualisationParagraph],
  },
  {
    id: "warranty",
    question: "What warranty do you provide?",
    paragraphs: [
      `Every project comes with a ${CAMPAIGN_CONFIG.workmanshipWarrantyYears}-year workmanship warranty from the date of handover. Appliances, sanitaryware and fittings also carry their manufacturers' warranties, and we can provide ${CAMPAIGN_CONFIG.waterproofingWarrantyPhrase}. After handover, our team is just a call away for any support you need.`,
    ],
    requiresClientConfirmation: true,
  },
  {
    id: "partial-kitchen-bathroom-first",
    question: "Can I renovate just the kitchen or bathrooms first?",
    paragraphs: [
      "Absolutely. Many homeowners start with the kitchen or bathrooms and renovate the rest of the villa in phases. We can design a complete concept for the whole villa now, so every phase fits together seamlessly when you're ready for the next one.",
    ],
  },
  {
    id: "dubai-areas-covered",
    question: "Which areas in Dubai do you cover?",
    paragraphs: [
      "We renovate villas across every major villa community in Dubai, including:",
    ],
    bullets: [
      "Premium & waterfront: Emirates Hills, Palm Jumeirah, Jumeirah Islands, Jumeirah Bay Island, Pearl Jumeirah, Al Barari, District One (MBR City).",
      "Emaar communities: Dubai Hills Estate, Arabian Ranches 1, 2 & 3, The Springs, The Meadows, The Lakes, The Valley, The Oasis.",
      "Golf & lifestyle communities: Jumeirah Golf Estates, Jumeirah Park, Victory Heights, DAMAC Hills, DAMAC Hills 2, Sobha Hartland.",
      "Family communities: Mudon, Villanova, Tilal Al Ghaf, Town Square, Al Furjan, Jumeirah Village Circle (JVC), Jumeirah Village Triangle (JVT), Motor City, The Sustainable City, Living Legends, Serena.",
      "Established neighbourhoods: Jumeirah 1, 2 & 3, Umm Suqeim, Al Safa, Al Wasl, Al Sufouh, Al Barsha, Mirdif, Nad Al Sheba, Al Mizhar, Al Khawaneej.",
    ],
    closing:
      "Don't see your community? We welcome villa renovation enquiries from anywhere in Dubai. Contact us and our team will arrange a site visit.",
  },
];
