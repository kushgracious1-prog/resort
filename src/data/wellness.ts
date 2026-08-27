export interface WellnessTreatment {
  id: string;
  title: string;
  durationMinutes: number;
  priceEuro: number;
  category: "thalasso" | "massage" | "facial" | "mindfulness";
  shortDescription: string;
}

export const WELLNESS_FACILITIES = [
  {
    name: "Seawater Thalassotherapy Pool",
    description: "Filtered directly from the deep Aegean cove and heated to body temperature, enriched with marine trace minerals."
  },
  {
    name: "Cedar & Herb Steam Room",
    description: "Infused with organic wild thyme and lavender harvested from the resort's private hill slopes."
  },
  {
    name: "Open-Air Sunset Yoga Deck",
    description: "Shaded teak deck positioned at the cliff's edge for morning salutations and evening meditation."
  },
  {
    name: "Seaside Treatment Pavilions",
    description: "Private bamboo-screened cabanas where guests receive treatments to the sound of crashing waves."
  }
];

export const WELLNESS_TREATMENTS: WellnessTreatment[] = [
  {
    id: "thalasso-signature-body-wrap",
    title: "Kyma Aegean Marine Mud Wrap",
    durationMinutes: 75,
    priceEuro: 160,
    category: "thalasso",
    shortDescription: "Mineral-rich Aegean sea silt combined with local olive leaf extract to detoxify and nourish sun-exposed skin."
  },
  {
    id: "deep-olive-oil-massage",
    title: "Family Reserve Olive & Sage Deep Tissue",
    durationMinutes: 60,
    priceEuro: 140,
    category: "massage",
    shortDescription: "Warm extra-virgin olive oil pressed on property infused with wild sage, releasing deep muscular tension."
  },
  {
    id: "coastal-botanical-facial",
    title: "Aegean Botanical Radiance Facial",
    durationMinutes: 60,
    priceEuro: 135,
    category: "facial",
    shortDescription: "Hydrating treatment using sea buckthorn serum, wild honey, and chilled marble stone massage."
  },
  {
    id: "sunset-breathwork-meditation",
    title: "Private Cliffside Guided Breathwork",
    durationMinutes: 45,
    priceEuro: 85,
    category: "mindfulness",
    shortDescription: "One-on-one pranayama breathwork session overlooking the ocean to quiet the mind and reset nervous system."
  }
];
