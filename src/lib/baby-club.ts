export type ClubTier = "Welcome Member" | "Growing Member" | "Champion Member";

export type LedgerEntryType = "earn" | "redeem" | "bonus" | "reverse";

export interface ClubMemberProfile {
  memberId: string;
  parentName: string;
  contact?: string;
  babyName?: string;
  babyBirthDate?: string; // Optional YYYY-MM-DD for birthday gift eligibility
  preferredSize: string;
  joinedAt: string;
  linkedPassportCode?: string;
  isPreviewMember: boolean;
}

export interface LoyaltyLedgerEntry {
  id: string;
  date: string;
  type: LedgerEntryType;
  pointsDelta: number;
  title: string;
  orderId?: string;
}

export interface ClubOffer {
  id: string;
  code: string;
  category:
    | "Welcome Offer"
    | "Birthday & Milestone"
    | "Exclusive Offer"
    | "Free Sample"
    | "Special Reward";
  title: string;
  description: string;
  minPointsRequired?: number;
  minOrdersRequired?: number;
  badge: string;
}

export interface ClubOrderRecord {
  id: string;
  date: string;
  productName: string;
  size: string;
  packCount: number;
  amountInr: number;
  pointsEarned: number;
  status: "Delivered";
}

export const CLUB_OFFERS: ClubOffer[] = [
  {
    id: "offer-welcome",
    code: "NAPPEEWELCOME",
    category: "Welcome Offer",
    title: "Welcome Offer — First Club Order Savings",
    description:
      "Special introductory savings on your very first Nappee Baby Club pack order.",
    badge: "First Order",
  },
  {
    id: "offer-birthday",
    code: "LITTLEBIRTHDAY",
    category: "Birthday & Milestone",
    title: "Baby Birthday & Milestone Surprise",
    description:
      "Celebrate your baby’s half-year and first birthday with a curated milestone gift box when birth date is added.",
    badge: "Milestone Gift",
  },
  {
    id: "offer-exclusive-bundle",
    code: "CLUBBUNDLE",
    category: "Exclusive Offer",
    title: "Members-Only Monthly Pack Offer",
    description:
      "Exclusive member pricing on multi-pack bundles tailored to your baby’s current diaper size.",
    badge: "Members Only",
  },
  {
    id: "offer-free-sample",
    code: "TRYNEWNAPPEE",
    category: "Free Sample",
    title: "Free Trial Sample Pack",
    description:
      "Request complimentary trial samples when new Nappee sizes or gentle care editions launch.",
    badge: "Free Sample",
  },
  {
    id: "offer-regular-reward",
    code: "LOYALPARENT",
    category: "Special Reward",
    title: "Repeat Parent Bonus Reward",
    description:
      "Extra reward perk unlocked after 3 completed Nappee orders—redeemable with your Loyalty Points.",
    minOrdersRequired: 3,
    badge: "3+ Orders",
  },
];

export const INITIAL_SAMPLE_ORDERS: ClubOrderRecord[] = [
  {
    id: "ORD-MYS-1042",
    date: "2026-11-24",
    productName: "Nappee Soft-Fit Diapers (Sample Pack)",
    size: "Newborn (NB)",
    packCount: 2,
    amountInr: 780,
    pointsEarned: 78,
    status: "Delivered",
  },
  {
    id: "ORD-MYS-0981",
    date: "2026-10-29",
    productName: "Nappee Soft-Fit Diapers (Starter Pack)",
    size: "Newborn (NB)",
    packCount: 1,
    amountInr: 420,
    pointsEarned: 42,
    status: "Delivered",
  },
];

export const INITIAL_SAMPLE_LEDGER: LoyaltyLedgerEntry[] = [
  {
    id: "led-3",
    date: "2026-11-24",
    type: "earn",
    pointsDelta: 78,
    title: "Points earned from Order ORD-MYS-1042",
    orderId: "ORD-MYS-1042",
  },
  {
    id: "led-2",
    date: "2026-10-29",
    type: "earn",
    pointsDelta: 42,
    title: "Points earned from Order ORD-MYS-0981",
    orderId: "ORD-MYS-0981",
  },
  {
    id: "led-1",
    date: "2026-10-25",
    type: "bonus",
    pointsDelta: 50,
    title: "Nappee Baby Club Welcome Bonus Points",
  },
];

export function generateMembershipId(seedName: string): string {
  const clean = seedName
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 3)
    .padEnd(3, "X");
  const num = Math.floor(1000 + Math.random() * 9000);
  return `NBC-MYS-${clean}-${num}`;
}

export function calculatePointsBalance(entries: LoyaltyLedgerEntry[]): number {
  return Math.max(
    0,
    entries.reduce((sum, entry) => sum + entry.pointsDelta, 0)
  );
}

export function calculatePointsForOrder(amountInr: number): number {
  if (!Number.isFinite(amountInr) || amountInr <= 0) return 0;
  return Math.floor(amountInr / 10); // 1 point per ₹10 spent
}

export function resolveClubTier(deliveredOrdersCount: number): ClubTier {
  if (deliveredOrdersCount >= 5) return "Champion Member";
  if (deliveredOrdersCount >= 2) return "Growing Member";
  return "Welcome Member";
}

export function validateClubRegistration(input: {
  parentName: string;
  contact?: string;
  preferredSize: string;
}): { valid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  if (!input.parentName.trim() || input.parentName.trim().length < 2) {
    errors.parentName = "Please enter your name to create your Membership Card.";
  }
  if (!input.preferredSize.trim()) {
    errors.preferredSize = "Please select a diaper size preference.";
  }
  if (input.contact && input.contact.trim().length > 0 && input.contact.trim().length < 5) {
    errors.contact = "Please enter a valid phone number or email, or leave it blank.";
  }
  return { valid: Object.keys(errors).length === 0, errors };
}
