export interface Experience {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: "sailing" | "culinary" | "wellness" | "excursion";
  duration: string;
  groupSize: string;
  description: string;
  highlights: string[];
  imageUrl: string;
  imageCaption: string;
}

export const EXPERIENCES: Experience[] = [
  {
    id: "sunset-sailing-cove",
    slug: "sunset-sailing-cove",
    title: "Aegean Sunset Sail & Secret Cove Swim",
    subtitle: "Private wooden boat excursion to uninhabited islet coves",
    category: "sailing",
    duration: "4 Hours (Late afternoon)",
    groupSize: "Up to 6 guests",
    description: "Board our traditional wooden kaiki at the harbor dock. Captain Nikos guides you along the secluded Náxima coastline to hidden sea caves and shallow turquoise bays accessible only by water, returning as the sun dips below the horizon.",
    highlights: [
      "Snorkeling in crystal-clear sea caves",
      "Chilled local Assyrtiko wine and cured mezze on board",
      "Unobstructed open-sea sunset views",
      "Captain & skipper guided"
    ],
    imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80",
    imageCaption: "Traditional wooden kaiki anchored in a secluded Aegean cove at sunset"
  },
  {
    id: "estate-olive-harvest",
    slug: "estate-olive-harvest-pressing",
    title: "Estate Olive Harvest & Cold-Pressing",
    subtitle: "Hands-on seasonal tradition in the Kyriakou family grove",
    category: "culinary",
    duration: "3 Hours (Morning)",
    groupSize: "Up to 10 guests",
    description: "Walk through our 200-year-old olive trees with Host Elena Kyriakou. Learn traditional hand-harvesting methods, followed by a visit to the local stone mill to sample unfiltered early-harvest extra virgin olive oil with warm sourdough.",
    highlights: [
      "Guided stroll through family groves",
      "Participation in seasonal hand netting & harvesting",
      "Virgin olive oil tasting paired with regional sea salts",
      "Take-home bottle of current season's press"
    ],
    imageUrl: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=1200&q=80",
    imageCaption: "Handmade ceramic bowls of cold-pressed extra virgin olive oil and warm bread in olive grove"
  },
  {
    id: "aegean-taverna-cooking-class",
    slug: "aegean-taverna-cooking-class",
    title: "Coastal Aegean Cooking Masterclass",
    subtitle: "Harvest from our organic garden and cook beside Chef Vangelis",
    category: "culinary",
    duration: "3.5 Hours (Midday)",
    groupSize: "Up to 8 guests",
    description: "Gather heirloom tomatoes, wild oregano, and caper leaves from our kitchen garden. Learn the art of slow-baked seafood claypots, fresh handmade phyllo, and traditional Greek dips before enjoying a shared long-table feast under the vine arbor.",
    highlights: [
      "Organic garden harvesting session",
      "Hands-on preparation of 4 traditional dishes",
      "Sommelier paired wine tasting with lunch",
      "Printed family recipe folder to take home"
    ],
    imageUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80",
    imageCaption: "Long wooden outdoor dining table set with rustic terracotta dishes and fresh garden herbs"
  },
  {
    id: "thalasso-full-moon-meditation",
    slug: "thalasso-full-moon-meditation",
    title: "Full Moon Thalasso & Starlight Sound Bath",
    subtitle: "Restorative night wellness ritual overlooking quiet ocean waters",
    category: "wellness",
    duration: "90 Minutes (Evening)",
    groupSize: "Up to 12 guests",
    description: "An evening sanctuary experience held on the open-air spa deck. Begins with gentle ocean-water foot bathing infused with Aegean herbs, followed by sound bowls tuned to ocean frequencies under the moonlight.",
    highlights: [
      "Warm saltwater herbal foot soak",
      "Tibetan singing bowl sound therapy",
      "Calming chamomile and mountain tea infusion",
      "Blanket-wrapped seaside stargazing"
    ],
    imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    imageCaption: "Open-air wooden wellness pavilion illuminated by soft lanterns against night sea"
  },
  {
    id: "ancient-path-hike",
    slug: "ancient-naxima-path-hike",
    title: "Ancient Trail Hike & Monastery Picnic",
    subtitle: "Guided trek through coastal herb trails to Byzantine ruins",
    category: "excursion",
    duration: "4 Hours (Early morning)",
    groupSize: "Up to 8 guests",
    description: "Follow historic mule tracks through wild thyme and sage hillsides leading to a restored 11th-century hilltop chapel. Enjoy panoramic views across three neighboring Aegean islands alongside a packed gourmet trail picnic.",
    highlights: [
      "Guided historical nature walk",
      "Identification of native wild culinary herbs",
      "Shaded picnic with artisan cheeses, dried figs, and fresh juice",
      "Panoramic hilltop photographic vantage points"
    ],
    imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    imageCaption: "Winding stone footpath along Aegean cliffside with wild thyme blooms"
  }
];
