export interface Room {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  category: "suite" | "villa" | "residence";
  capacity: {
    adults: number;
    children: number;
    maxGuests: number;
  };
  sizeSqMeters: number;
  bedConfiguration: string;
  viewType: "Sea View" | "Garden & Coast View" | "Panoramic Aegean View";
  indicativeRateEuro: {
    low: number;
    high: number;
  };
  features: string[];
  heroImageUrl: string;
  heroImageCaption: string;
  galleryImages: string[];
  galleryCaptions: string[];
  blockedDateRanges?: {
    start: string; // YYYY-MM-DD
    end: string;   // YYYY-MM-DD
  }[];
}

export const ROOMS: Room[] = [
  {
    id: "suite-aegean-horizon",
    slug: "aegean-horizon-suite",
    name: "Aegean Horizon Suite",
    subtitle: "Sun-drenched coastal retreat with a shaded sea-view terrace",
    description: "Perched above the cove with unobstructed vistas across the Aegean waters. Featuring handmade limewash plaster walls, natural linen drapery, a marble thalassotherapy rain shower, and a private teak deck tailored for quiet afternoon reading.",
    category: "suite",
    capacity: {
      adults: 2,
      children: 0,
      maxGuests: 2,
    },
    sizeSqMeters: 55,
    bedConfiguration: "One King Bed",
    viewType: "Panoramic Aegean View",
    indicativeRateEuro: {
      low: 420,
      high: 680,
    },
    features: [
      "Private sea-view deck",
      "Thalassotherapy rain shower",
      "Estate olive oil amenities",
      "Nespresso coffee bar",
      "Complimentary morning herbal tea service"
    ],
    heroImageUrl: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1600&q=85",
    heroImageCaption: "Aegean Horizon Suite terrace overlooking the sunlit coastal waters",
    galleryImages: [
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=85"
    ],
    galleryCaptions: [
      "King bedroom with bespoke linen sheets and soft morning light",
      "Spacious marble bathroom with open rain shower",
      "Private shaded balcony with outdoor lounge chairs"
    ],
    blockedDateRanges: [
      {
        start: "2025-06-15",
        end: "2025-06-22",
      }
    ]
  },
  {
    id: "suite-olive-grove",
    slug: "olive-grove-suite",
    name: "Olive Grove Suite",
    subtitle: "Tranquil sanctuary immersed in century-old olive trees",
    description: "Nestled within the resort's historic garden, this suite offers absolute seclusion. Ground-floor access opens onto a private courtyard with stone benching, surrounded by fragrance of sea breeze and wild lavender.",
    category: "suite",
    capacity: {
      adults: 2,
      children: 1,
      maxGuests: 3,
    },
    sizeSqMeters: 62,
    bedConfiguration: "One King Bed + Daybed",
    viewType: "Garden & Coast View",
    indicativeRateEuro: {
      low: 380,
      high: 590,
    },
    features: [
      "Private stone courtyard",
      "Freestanding soaking tub",
      "Curated record player & Greek vinyls",
      "Walk-in closet",
      "Organic botanical toiletries"
    ],
    heroImageUrl: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?auto=format&fit=crop&w=1600&q=85",
    heroImageCaption: "Olive Grove Suite private terrace bordered by lavender and ancient olive trees",
    galleryImages: [
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=85"
    ],
    galleryCaptions: [
      "Sunlit living lounge with daybed seating",
      "Deep soaking tub with views of the private garden",
      "Courtyard reading corner in afternoon shade"
    ]
  },
  {
    id: "villa-cliffside-pool",
    slug: "cliffside-pool-villa",
    name: "Cliffside Pool Villa",
    subtitle: "Bi-level coastal residence with private seawater plunge pool",
    description: "Our flagship villa built directly into the Náxima rock face. Features double-height glass framing sunset views, a hand-tiled seawater plunge pool, outdoor dining gazebo, and personalized host concierge service.",
    category: "villa",
    capacity: {
      adults: 4,
      children: 2,
      maxGuests: 6,
    },
    sizeSqMeters: 140,
    bedConfiguration: "Two King Bedrooms",
    viewType: "Panoramic Aegean View",
    indicativeRateEuro: {
      low: 950,
      high: 1650,
    },
    features: [
      "Private heated seawater plunge pool",
      "Dual en-suite master bedrooms",
      "Outdoor dining pavilion with chef prep counter",
      "Dedicated host attendant",
      "Sunset aperitivo service"
    ],
    heroImageUrl: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=85",
    heroImageCaption: "Cliffside Pool Villa infinity terrace at dusk showing Aegean horizon",
    galleryImages: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1600&q=85"
    ],
    galleryCaptions: [
      "Main living pavilion with open timber ceiling",
      "Master bedroom opening directly to the private plunge pool deck",
      "En-suite stone bathroom with double marble vanity"
    ],
    blockedDateRanges: [
      {
        start: "2025-07-01",
        end: "2025-07-10",
      }
    ]
  },
  {
    id: "residence-naxima",
    slug: "naxima-coast-residence",
    name: "Náxima Coast Residence",
    subtitle: "Expansive three-bedroom family estate overlooking the harbor",
    description: "Designed for families or groups of friends traveling together. Combines traditional Cycladic architecture with spacious modern indoor-outdoor living, fully equipped kitchenette, and expansive terrace for group dinners.",
    category: "residence",
    capacity: {
      adults: 6,
      children: 2,
      maxGuests: 8,
    },
    sizeSqMeters: 195,
    bedConfiguration: "Two King Beds + Two Twin Beds",
    viewType: "Sea View",
    indicativeRateEuro: {
      low: 1250,
      high: 2100,
    },
    features: [
      "Three master suites with private baths",
      "Bespoke kitchen & dining lounge",
      "Spacious covered dining veranda",
      "Direct footbridge access to harbor beach",
      "Private arrival transfer included"
    ],
    heroImageUrl: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1600&q=85",
    heroImageCaption: "Náxima Coast Residence shaded outdoor dining veranda with harbor background",
    galleryImages: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85"
    ],
    galleryCaptions: [
      "Expansive grand salon with handcrafted stone hearth",
      "Second bedroom suite with twin beds and garden balcony",
      "Open kitchen counter prepared with fresh estate produce"
    ]
  },
  {
    id: "suite-thalassa-hideaway",
    slug: "thalassa-hideaway-suite",
    name: "Thalassa Hideaway Suite",
    subtitle: "Intimate water's-edge haven with private dip pool",
    description: "Steps from the water line, this suite lets you fall asleep to the rhythm of gentle Aegean waves. Thoughtfully crafted for couples seeking quiet intimacy with direct coastal breeze.",
    category: "suite",
    capacity: {
      adults: 2,
      children: 0,
      maxGuests: 2,
    },
    sizeSqMeters: 50,
    bedConfiguration: "One King Bed",
    viewType: "Sea View",
    indicativeRateEuro: {
      low: 490,
      high: 780,
    },
    features: [
      "Private cliffside dip pool",
      "Steps from private swimming cove",
      "Bespoke breakfast served on your deck",
      "Yoga mat & wellness kit",
      "Daily twilight wine pairing"
    ],
    heroImageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1600&q=85",
    heroImageCaption: "Thalassa Hideaway Suite terrace just above the quiet sea cove",
    galleryImages: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1600&q=85"
    ],
    galleryCaptions: [
      "Intimate king bed setup with panoramic sea windows",
      "Dip pool deck at golden hour",
      "Custom marble bathroom with open coastal air flow"
    ]
  }
];
