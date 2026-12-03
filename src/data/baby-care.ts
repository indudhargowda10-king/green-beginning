export interface DiaperCareCard {
  id: string;
  category: "Essentials" | "Hygiene" | "Choosing the Right Fit";
  title: string;
  summary: string;
  bullets: string[];
}

export interface DiaperCareFaq {
  id: string;
  question: string;
  answer: string;
  reviewed: boolean;
}

export const DIAPER_CARE_CARDS: DiaperCareCard[] = [
  {
    id: "changing-essentials",
    category: "Essentials",
    title: "Diaper-Changing Essentials",
    summary:
      "Keep a small, organised basket nearby so you never have to step away mid-change.",
    bullets: [
      "Fresh diaper in the right size range",
      "Warm water & soft cotton cloth or fragrance-free wipes",
      "Clean, washable changing mat or folded cotton sheet",
      "Lined bin or sealed disposal bag within reach",
    ],
  },
  {
    id: "gentle-hygiene",
    category: "Hygiene",
    title: "Gentle Hygiene Routine",
    summary:
      "Clean gently, dry thoroughly and keep hands clean before and after every change.",
    bullets: [
      "Always wipe gently from front to back to keep the area clean",
      "Pat skin dry with a soft cotton cloth before fastening a fresh diaper",
      "Check skin creases around the thighs and waist for trapped moisture",
      "Wash hands with soap and water after securing the used diaper",
    ],
  },
  {
    id: "right-fit",
    category: "Choosing the Right Fit",
    title: "Choosing the Right Fit",
    summary:
      "A snug, comfortable fit helps prevent leaks without leaving tight marks on delicate skin.",
    bullets: [
      "Two fingers should slide comfortably inside the waistband",
      "Leg cuffs should sit gently outward around the thighs, not tucked in",
      "Fasten tabs symmetrically on the front waistband",
      "Move up a size if red marks persist or leaks happen repeatedly",
    ],
  },
];

export const DIAPER_CARE_FAQS: DiaperCareFaq[] = [
  {
    id: "faq-frequency",
    question: "How often should I check or change my newborn’s diaper?",
    answer:
      "Newborns typically need a diaper check every 2 to 3 hours, and promptly after every bowel movement. Regular changes keep skin dry and comfortable.",
    reviewed: true,
  },
  {
    id: "faq-size-up",
    question: "How do I know when it is time to size up?",
    answer:
      "Signs include snug waistbands leaving persistent marks, tabs fastening near the outer edges, the waistband sitting below the belly button, or frequent leaks.",
    reviewed: true,
  },
  {
    id: "faq-rash-hospital",
    question: "What should I do if my baby develops redness or skin irritation?",
    answer:
      "Keep the area clean, pat dry gently, and allow brief diaper-free air time. If redness persists, spreads, blisters, or looks uncomfortable, consult your hospital care team or paediatrician rather than applying unprescribed creams.",
    reviewed: true,
  },
  {
    id: "faq-umbilical-cord",
    question: "How do I fit a diaper around the umbilical cord stump?",
    answer:
      "Fold the front waistband gently downward below the cord stump (or use a contoured newborn cut if provided) so air circulates and the area stays dry. Follow your hospital’s specific cord-care advice.",
    reviewed: true,
  },
];

export const HOSPITAL_DIAPER_CARE_SLOT = {
  published: false,
  note: "Space reserved for hospital-approved newborn skin and diaper care instructions supplied by participating maternity units.",
};
