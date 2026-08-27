export interface GalleryItem {
  id: string;
  category: "suites" | "grounds" | "dining" | "coastline";
  caption: string;
  imageUrl: string;
  aspectRatio: "16/9" | "4/3" | "1/1" | "3/4";
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    category: "suites",
    caption: "Aegean Horizon Suite terrace looking out over tranquil morning waters",
    imageUrl: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: "16/9",
  },
  {
    id: "g2",
    category: "suites",
    caption: "Cliffside Pool Villa private seawater dip pool illuminated at sunset",
    imageUrl: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: "4/3",
  },
  {
    id: "g3",
    category: "grounds",
    caption: "Stone pathways shaded by ancient bougainvillea and olive trees",
    imageUrl: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: "3/4",
  },
  {
    id: "g4",
    category: "dining",
    caption: "Taverna Náxima water-edge dinner setup under flickering lantern light",
    imageUrl: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: "16/9",
  },
  {
    id: "g5",
    category: "dining",
    caption: "Sommelier presenting rare Cycladic white wine at Ákron Wine Bar",
    imageUrl: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: "4/3",
  },
  {
    id: "g6",
    category: "coastline",
    caption: "Private sea cove with crystal-clear turquoise swimming waters",
    imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: "16/9",
  },
  {
    id: "g7",
    category: "grounds",
    caption: "Open-air thalassotherapy pool overlooking the Aegean horizon",
    imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: "16/9",
  },
  {
    id: "g8",
    category: "coastline",
    caption: "Traditional kaiki wooden sailboat anchored off the Náxima cliffs",
    imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: "4/3",
  }
];
