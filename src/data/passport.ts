export type PassportStatus =
  | "Awaiting planting"
  | "Planted"
  | "Growth update available";

export interface PassportPhotoEntry {
  id: string;
  url: string;
  alt: string;
  caption: string;
  recordedAt: string;
  stageLabel: string;
}

export interface PassportRecord {
  treeId: string;
  status: PassportStatus;
  species?: string;
  scientificName?: string;
  plantingDate?: string;
  generalArea?: string;
  careNote?: string;
  photos: PassportPhotoEntry[];
  isSample: boolean;
}

/**
 * Sample passport records used ONLY when the live passport backend is
 * unavailable so parents/reviewers can preview all passport statuses.
 * Zero baby, parent, or hospital PII is included.
 */
export const SAMPLE_PASSPORT_RECORDS: Record<string, PassportRecord> = {
  "SAMPLE-GROWTH": {
    treeId: "GB-SAMPLE-0142",
    status: "Growth update available",
    species: "Neem",
    scientificName: "Azadirachta indica",
    plantingDate: "2026-08-14",
    generalArea: "Kukkarahalli Green Belt, Mysuru",
    careNote:
      "First seasonal mulching and bamboo guard check completed. Healthy new leaf shoots observed.",
    isSample: true,
    photos: [
      {
        id: "p1",
        url: "/images/plantation-sapling.jpg",
        alt: "Young neem sapling supported with a protective bamboo guard in rich soil",
        caption: "Planted and mulched during the August monsoon drive.",
        recordedAt: "2026-08-14",
        stageLabel: "Planting Day",
      },
      {
        id: "p2",
        url: "/images/growth-update.jpg",
        alt: "Fresh translucent green sapling leaves in morning sunlight",
        caption:
          "3-month check-in: steady root establishment and tender new shoots.",
        recordedAt: "2026-11-18",
        stageLabel: "3-Month Growth Update",
      },
    ],
  },
  "SAMPLE-PLANTED": {
    treeId: "GB-SAMPLE-0189",
    status: "Planted",
    species: "Pongamia (Honge)",
    scientificName: "Millettia pinnata",
    plantingDate: "2026-11-02",
    generalArea: "Lingambudhi Eco-Buffer, Mysuru",
    careNote:
      "Sapling planted and watered. Growth photos will be added after the first scheduled field check.",
    isSample: true,
    photos: [],
  },
  "SAMPLE-AWAITING": {
    treeId: "GB-SAMPLE-0205",
    status: "Awaiting planting",
    generalArea: "Scheduled for the upcoming Mysuru planting batch",
    careNote:
      "Your baby’s tree allocation is confirmed. Species, planting date and general area will appear here once planted.",
    isSample: true,
    photos: [],
  },
};
