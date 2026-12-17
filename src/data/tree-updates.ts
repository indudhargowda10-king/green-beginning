export interface TreePlantationUpdate {
  id: string;
  species: string;
  scientificName?: string;
  location: string;
  plantingDate: string;
  updateDate: string;
  stage: "Newly Planted" | "Sapling Care" | "Growth Milestone";
  summary: string;
  careActivities: string[];
  photoUrl: string;
  photoAlt: string;
  published: boolean;
}

/**
 * Add verified plantation updates here once field photographs and records are
 * confirmed by Parisara Samrakshana Foundation. Sample records are intentionally
 * omitted so unverified numbers are never presented as live achievements.
 *
 * Example entry:
 * {
 *   id: "drive-2026-01",
 *   species: "Neem",
 *   scientificName: "Azadirachta indica",
 *   location: "Mysuru Green Zone",
 *   plantingDate: "2026-12-20",
 *   updateDate: "2026-12-20",
 *   stage: "Newly Planted",
 *   summary: "Verified planting update description.",
 *   careActivities: ["Initial watering", "Protective bamboo guard"],
 *   photoUrl: "/images/plantation-sapling.jpg",
 *   photoAlt: "Young neem sapling in fertile soil",
 *   published: true,
 * }
 */
export const TREE_PLANTATION_UPDATES: TreePlantationUpdate[] = [];

export function filterPublishedTreeUpdates(
  updates: TreePlantationUpdate[]
): TreePlantationUpdate[] {
  return updates.filter((item) => item.published);
}

export function getPublishedTreeUpdates(): TreePlantationUpdate[] {
  return filterPublishedTreeUpdates(TREE_PLANTATION_UPDATES);
}
