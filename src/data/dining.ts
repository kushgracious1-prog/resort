export interface DiningVenue {
  id: string;
  name: string;
  tagline: string;
  description: string;
  hours: string;
  ambiance: string;
  concept: string;
  heroImageUrl: string;
  heroImageCaption: string;
  menuHighlights: {
    category: string;
    items: {
      name: string;
      description: string;
      priceEuro: number;
    }[];
  }[];
}

export const DINING_VENUES: DiningVenue[] = [
  {
    id: "taverna-naxima",
    name: "Taverna Náxima",
    tagline: "Harbor-front sea dining shaped by daily catches and estate olive oil",
    description: "Operating since 1976 as the heart of Kyma Bay. Chef Vangelis works directly with local Náxima fishermen and our organic gardens to deliver honest, flavor-rich Aegean dishes served under stone arches and ancient tamarix trees.",
    hours: "Lunch 12:30 – 16:00 | Dinner 19:00 – 23:00",
    ambiance: "Unpretentious coastal charm, wooden tables, sea breeze, soft acoustic music",
    concept: "Traditional Aegean Seafood & Garden Terroir",
    heroImageUrl: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    heroImageCaption: "Outdoor dining tables under tamarix trees right along the harbor water edge",
    menuHighlights: [
      {
        category: "Starters & Mezze",
        items: [
          {
            name: "Estate Olives & Warm Sourdough",
            description: "Cold-pressed Kyriakou family extra virgin olive oil, wild oregano, citrus sea salt",
            priceEuro: 12,
          },
          {
            name: "Charred Náxima Octopus",
            description: "Slow-roasted over olive wood, yellow split pea fava, pickled caper leaves",
            priceEuro: 22,
          },
          {
            name: "Grilled Aegean Halloumi & Figs",
            description: "Local goat cheese, thyme honey glaze, toasted walnuts",
            priceEuro: 18,
          }
        ]
      },
      {
        category: "Mains from Land & Sea",
        items: [
          {
            name: "Wild Sea Bass in Claypot",
            description: "Baked with fennel bulb, cherry tomatoes, Assyrtiko wine broth, fresh herbs",
            priceEuro: 34,
          },
          {
            name: "Slow-Braised Aegean Lamb Kleftiko",
            description: "Wrapped in parchment with lemon potatoes, kefalotyri cheese, garlic cloves",
            priceEuro: 31,
          },
          {
            name: "Lobster & Orzo 'Kritharotto'",
            description: "Local spiny lobster, tomato reduction, wild saffron, fresh basil",
            priceEuro: 46,
          }
        ]
      }
    ]
  },
  {
    id: "akron-wine-bar",
    name: "Ákron Sunset Wine Bar",
    tagline: "Cliffside terrace featuring rare Cycladic vintages and small plates",
    description: "Perched high on the western headland, Ákron is our evening gathering spot. Curated by Head Sommelier Giannis, the cellar highlights indigenous Aegean grapes—Assyrtiko, Malagousia, and Mandilaria—paired with delicate cured meats and artisan cheeses.",
    hours: "Open Daily 17:30 – 00:30",
    ambiance: "Intimate cliffside sunset lounge, low linen seating, ambient soft lighting",
    concept: "Aegean Volcanic Wines & Artisanal Cured Bites",
    heroImageUrl: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80",
    heroImageCaption: "Wine glasses set on cliffside terrace counter overlooking golden sunset",
    menuHighlights: [
      {
        category: "Cellar Highlights",
        items: [
          {
            name: "Santorini Old Vine Assyrtiko (2021)",
            description: "Mineral-driven white with vibrant citrus acidity and sea salt finish",
            priceEuro: 16,
          },
          {
            name: "Kyma Reserve Mandilaria (2019)",
            description: "Rich red aged in Aegean oak, notes of sun-dried fig and dark plum",
            priceEuro: 18,
          }
        ]
      },
      {
        category: "Sunset Small Plates",
        items: [
          {
            name: "Cycladic Board",
            description: "Aged Graviera, smoked Metsovone, dry-cured pork loin, wild caperberries, fig preserve",
            priceEuro: 26,
          },
          {
            name: "Fresh Red Mullet Crudo",
            description: "Thinly sliced raw catch, sea buckthorn oil, sea salt flakes, micro herbs",
            priceEuro: 24,
          }
        ]
      }
    ]
  }
];
