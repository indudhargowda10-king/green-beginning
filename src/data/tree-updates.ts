export interface TreePlantationUpdate {
  id: string;
  species: string;
  scientificName: string;
  location: string;
  plantingDate: string;
  updateDate: string;
  stage: "Newly Planted" | "Sapling Care" | "Growth Milestone";
  saplingCount: number;
  summary: string;
  careActivities: string[];
  photoUrl: string;
  photoAlt: string;
  published: boolean;
  isSample: boolean;
}

export const TREE_PLANTATION_UPDATES: TreePlantationUpdate[] = [
  {
    id: "upd-kukkarahalli-neem",
    species: "Neem",
    scientificName: "Azadirachta indica",
    location: "Kukkarahalli Green Belt, Mysuru",
    plantingDate: "2026-08-14",
    updateDate: "2026-11-18",
    stage: "Growth Milestone",
    saplingCount: 24,
    summary:
      "24 native Neem saplings checked after post-monsoon rains; fresh shoots and healthy leaf canopy observed across the cluster.",
    careActivities: [
      "Organic leaf-litter mulching around base",
      "Woven bamboo guard inspection",
      "Manual weed clearing",
    ],
    photoUrl: "/images/growth-update.jpg",
    photoAlt: "Fresh green leaves sprouting on a young sapling in morning sunlight",
    published: true,
    isSample: true,
  },
  {
    id: "upd-lingambudhi-honge",
    species: "Pongamia (Honge)",
    scientificName: "Millettia pinnata",
    location: "Lingambudhi Eco-Buffer, Mysuru",
    plantingDate: "2026-09-22",
    updateDate: "2026-11-05",
    stage: "Sapling Care",
    saplingCount: 18,
    summary:
      "18 Honge saplings watered and reinforced with natural soil basins ahead of dry-season care.",
    careActivities: [
      "Soil basin reshaping for water retention",
      "Protective stake tightening",
      "Baseline height measurement logged",
    ],
    photoUrl: "/images/plantation-sapling.jpg",
    photoAlt: "Young sapling protected with a woven bamboo guard in fertile dark soil",
    published: true,
    isSample: true,
  },
  {
    id: "upd-hebbal-champaca",
    species: "Sampige (Champaca)",
    scientificName: "Magnolia champaca",
    location: "Hebbal Community Grove, Mysuru",
    plantingDate: "2026-10-28",
    updateDate: "2026-11-24",
    stage: "Newly Planted",
    saplingCount: 15,
    summary:
      "15 Sampige saplings planted with compost-enriched pits and documented for participating hospital batches.",
    careActivities: [
      "Initial deep watering completed",
      "Batch geotagging to general grove zone",
      "First-month survival check scheduled",
    ],
    photoUrl: "/images/hero-sapling.jpg",
    photoAlt: "Gentle hands cupping rich dark soil around a newly planted young sapling",
    published: true,
    isSample: true,
  },
];

export function getPublishedTreeUpdates(options: {
  includeSample: boolean;
}): TreePlantationUpdate[] {
  return TREE_PLANTATION_UPDATES.filter(
    (item) => item.published && (options.includeSample || !item.isSample)
  );
}
