export interface Offer {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  validDates: string;
  minimumStay: string;
  description: string;
  inclusions: string[];
  recommendedRoomSlug: string;
  imageUrl: string;
  imageCaption: string;
}

export const OFFERS: Offer[] = [
  {
    id: "spring-sea-escape",
    slug: "spring-sea-escape",
    title: "Aegean Spring Serenity",
    subtitle: "Reawaken your senses with early season tranquility and wellness",
    validDates: "April 15 – June 10",
    minimumStay: "3 Nights",
    description: "Experience the Náxima Coast before summer's peak. Crisp morning breezes, wild coastal floral blooms, and unhurried afternoons at our thalassotherapy spa.",
    inclusions: [
      "Daily full Aegean breakfast served on your suite deck",
      "One complimentary 60-minute Thalasso Signature Treatment per guest",
      "Welcome bottle of Kyriakou family estate olive oil and reserve wine",
      "Flexible early check-in and late check-out (subject to availability)"
    ],
    recommendedRoomSlug: "aegean-horizon-suite",
    imageUrl: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80",
    imageCaption: "Morning breakfast spread on suite terrace with calm blue Aegean background"
  },
  {
    id: "honeymoon-coastal-sanctuary",
    slug: "honeymoon-coastal-sanctuary",
    title: "Barefoot Romance & Coastal Solitude",
    subtitle: "A secluded retreat tailored for newly married couples and anniversaries",
    validDates: "May 1 – October 30",
    minimumStay: "4 Nights",
    description: "Designed for quiet connection. Enjoy private cliffside plunge pools, intimate twilight dinners at our harbor taverna, and a private sunset boat trip along secret coves.",
    inclusions: [
      "Private 4-hour sunset kaiki sailing excursion with champagne",
      "Four-course candlelit dinner at Taverna Náxima with wine pairing",
      "Couples aromatherapy wellness massage on open-air deck",
      "Daily fresh fruit and floral arrangements"
    ],
    recommendedRoomSlug: "cliffside-pool-villa",
    imageUrl: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80",
    imageCaption: "Private candlelit evening table setup on cliffside deck overlooking the sea"
  },
  {
    id: "autumn-culinary-harvest",
    slug: "autumn-culinary-harvest",
    title: "Autumn Olive Harvest & Terroir Journey",
    subtitle: "Celebrate the bounty of Aegean food culture and vintage harvest",
    validDates: "September 15 – November 10",
    minimumStay: "3 Nights",
    description: "Immerse yourself in the traditional Greek autumn harvest. Participate in olive picking, private wine tastings with local vintners, and cozy tavern evenings.",
    inclusions: [
      "Hands-on estate olive harvest and cold-pressing masterclass",
      "Sommelier-led tasting of rare Cycladic volcanic wines",
      "Seasonal 3-course tasting menu at our Wine Bar",
      "Take-home gift basket of fresh harvest extra virgin olive oil and sea salts"
    ],
    recommendedRoomSlug: "olive-grove-suite",
    imageUrl: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=1200&q=80",
    imageCaption: "Autumn olive harvest baskets and ceramic jars of fresh estate olive oil"
  }
];
