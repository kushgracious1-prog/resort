export interface GalleryItem {
  id: string;
  category: "suites" | "grounds" | "dining" | "coastline";
  caption: string;
  aspectRatio: "16/9" | "4/3" | "1/1" | "3/4";
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    category: "suites",
    caption: "Aegean Horizon Suite terrace looking out over tranquil morning waters",
    aspectRatio: "16/9",
  },
  {
    id: "g2",
    category: "suites",
    caption: "Cliffside Pool Villa private seawater dip pool illuminated at sunset",
    aspectRatio: "4/3",
  },
  {
    id: "g3",
    category: "grounds",
    caption: "Stone pathways shaded by ancient bougainvillea and olive trees",
    aspectRatio: "3/4",
  },
  {
    id: "g4",
    category: "dining",
    caption: "Taverna Náxima water-edge dinner setup under flickering lantern light",
    aspectRatio: "16/9",
  },
  {
    id: "g5",
    category: "dining",
    caption: "Sommelier presenting rare Cycladic white wine at Ákron Wine Bar",
    aspectRatio: "4/3",
  },
  {
    id: "g6",
    category: "coastline",
    caption: "Private sea cove with crystal-clear turquoise swimming waters",
    aspectRatio: "16/9",
  },
  {
    id: "g7",
    category: "grounds",
    caption: "Open-air thalassotherapy pool overlooking the Aegean horizon",
    aspectRatio: "16/9",
  },
  {
    id: "g8",
    category: "coastline",
    caption: "Traditional kaiki wooden sailboat anchored off the Náxima cliffs",
    aspectRatio: "4/3",
  }
];
