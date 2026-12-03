export type GuideReviewStatus = "approved" | "pending_review";

export interface ParentGuideTopic {
  id: string;
  title: string;
  category:
    | "Preparing to Bring Baby Home"
    | "Understanding Your Newborn"
    | "Essential Newborn Care"
    | "Your Baby’s First Check-ups"
    | "When to Seek Medical Help";
  summary: string;
  checklist: string[];
  reviewStatus: GuideReviewStatus;
  isMedicalInstruction: boolean;
}

export const PARENTS_GUIDE_SECTIONS = [
  { id: "preparing-home", number: "01", title: "Preparing to Bring Baby Home" },
  { id: "understanding-newborn", number: "02", title: "Understanding Your Newborn" },
  { id: "essential-care", number: "03", title: "Essential Newborn Care" },
  { id: "first-checkups", number: "04", title: "Your Baby’s First Check-ups" },
  { id: "seek-help", number: "05", title: "When to Seek Medical Help" },
] as const;

export interface PreparingChecklistGroup {
  id: string;
  heading: string;
  items: { id: string; text: string }[];
}

export const PREPARING_HOME_CHECKLIST: PreparingChecklistGroup[] = [
  {
    id: "before-leaving-hospital",
    heading: "Before leaving the hospital",
    items: [
      {
        id: "hosp-discharge-records",
        text: "Keep the discharge summary, prescriptions and baby’s health/vaccination record safely together.",
      },
      {
        id: "hosp-followup-contact",
        text: "Confirm your baby’s first follow-up appointment and save the hospital’s contact number.",
      },
      {
        id: "hosp-feeding-cord",
        text: "Ask your nurse or doctor to explain feeding guidance, cord care and any special instructions for your baby.",
      },
      {
        id: "hosp-whom-contact",
        text: "Ask whom to contact if you have a concern after returning home.",
      },
    ],
  },
  {
    id: "prepare-at-home",
    heading: "Prepare at home",
    items: [
      {
        id: "home-clean-space",
        text: "Set up a clean, smoke-free and comfortable space for your baby.",
      },
      {
        id: "home-sleep-surface",
        text: "Prepare a firm, flat and separate sleep surface for the baby.",
      },
      {
        id: "home-clothes-supplies",
        text: "Keep clean clothes and basic care supplies ready.",
      },
      {
        id: "home-visitors-hands",
        text: "Ask family members and visitors to wash their hands before holding the baby and avoid visits when unwell.",
      },
    ],
  },
];

export interface NewbornCueItem {
  id: string;
  label: string;
  description: string;
  iconName: "utensils" | "heart" | "moon";
}

export const UNDERSTANDING_NEWBORN_CUES: NewbornCueItem[] = [
  {
    id: "cue-hunger",
    label: "Hunger",
    description:
      "stirring, bringing hands to the mouth, turning towards the breast or making sucking movements.",
    iconName: "utensils",
  },
  {
    id: "cue-comfort",
    label: "Need for comfort",
    description:
      "crying, unsettled movements or wanting to be held close.",
    iconName: "heart",
  },
  {
    id: "cue-rest",
    label: "Need for rest",
    description:
      "looking away, yawning or becoming less responsive to interaction.",
    iconName: "moon",
  },
];

export const UNDERSTANDING_NEWBORN_REMEMBER = [
  "Crying is one way babies communicate. Respond calmly and check common needs such as feeding, comfort, temperature and rest.",
  "Never shake a baby. If you feel overwhelmed, place your baby safely on their back in the cot and ask a trusted adult for help.",
];

export interface EssentialCareCard {
  id: string;
  title: "Feeding" | "Safe sleep" | "Gentle hygiene" | "Bonding";
  imageUrl: string;
  imageAlt: string;
  points: string[];
}

export const ESSENTIAL_NEWBORN_CARE_CARDS: EssentialCareCard[] = [
  {
    id: "care-feeding",
    title: "Feeding",
    imageUrl: "/images/feeding-comfort.jpg",
    imageAlt:
      "Mother seated calmly in soft morning window light holding and feeding her swaddled newborn",
    points: [
      "Breast milk is recommended as the sole source of nutrition for most babies during the first six months. Seek support from your maternity team if feeding is difficult.",
      "Feed responsively and follow your clinician’s advice, especially if your baby was born early, has a low birth weight or needs a special feeding plan.",
      "Do not give water, honey or other foods to a young infant unless a qualified clinician specifically advises it.",
    ],
  },
  {
    id: "care-safe-sleep",
    title: "Safe sleep",
    imageUrl: "/images/safe-sleep-crib.jpg",
    imageAlt:
      "Clean wooden newborn bassinet with a firm flat mattress and smooth ivory fitted sheet, free of pillows or loose objects",
    points: [
      "Place your baby on their back for every sleep.",
      "Use a firm, flat, level sleep surface with a fitted sheet.",
      "Keep pillows, loose blankets, soft toys and other soft objects out of the baby’s sleep space.",
      "Keep the baby’s sleep area close to you, but on a separate surface.",
    ],
  },
  {
    id: "care-gentle-hygiene",
    title: "Gentle hygiene",
    imageUrl: "/images/gentle-hygiene.jpg",
    imageAlt:
      "Clean hands holding a soft folded cream cotton cloth beside a bowl of warm water",
    points: [
      "Wash your hands before handling your baby.",
      "Keep the umbilical cord stump clean and dry and follow the hospital’s instructions.",
      "Handle your baby gently and use only products or medicines recommended by your care team.",
    ],
  },
  {
    id: "care-bonding",
    title: "Bonding",
    imageUrl: "/images/mother-baby-bonding.jpg",
    imageAlt:
      "Newborn baby's tiny fingers gently holding a mother's finger in warm morning light",
    points: [
      "Talk, sing and smile gently when your baby is alert.",
      "Hold your baby safely and respond to their cues.",
      "Try short periods of supervised tummy time while your baby is awake. Always place baby on their back for sleep.",
    ],
  },
];

export const FIRST_CHECKUPS_KEEP_TRACK = [
  "Attend the follow-up visits advised by your hospital or paediatrician.",
  "Follow the current Government of India immunisation schedule recommended by your healthcare provider.",
  "Carry your baby’s health record to appointments and keep it updated.",
  "Ask your care team when the next visit is due and whom to contact between visits.",
];

export const FIRST_CHECKUPS_QUESTIONS = [
  {
    id: "q-weight",
    text: "Is my baby feeding and gaining weight as expected?",
  },
  {
    id: "q-changes",
    text: "What changes in behaviour, temperature or feeding should concern us?",
  },
  {
    id: "q-next-visit",
    text: "When is the next check-up and vaccination due?",
  },
  {
    id: "q-additional",
    text: "Does my baby need any additional follow-up?",
  },
];

export const SEEK_MEDICAL_HELP_SIGNS = [
  "Has difficulty breathing, severe chest movement while breathing, or looks blue, grey or unusually pale.",
  "Cannot feed, is feeding poorly, is unusually sleepy or is difficult to wake.",
  "Has a seizure or convulsion.",
  "Has a fever, feels unusually cold, or has a sudden concerning change in condition.",
  "Develops yellowing in the first 24 hours after birth, or yellow palms or soles.",
];

export const SEEK_MEDICAL_HELP_IMPORTANT =
  "Newborns can become unwell quickly. If you are worried, contact your paediatrician or go to the nearest appropriate medical facility. Follow the emergency instructions given by your hospital.";

export const MEDICAL_DISCLAIMER =
  "This guide provides general educational information and does not replace advice, diagnosis or treatment from your baby’s doctor or maternity-care team. Always follow the instructions given by your healthcare professionals. In an emergency, seek medical care immediately.";

export const CLINICAL_REVIEW_REFERENCES = [
  {
    title: "World Health Organization — Essential newborn care",
    url: "https://www.who.int/teams/maternal-newborn-child-adolescent-health-and-ageing/newborn-health/essential-newborn-care",
  },
  {
    title: "World Health Organization — Newborns: improving survival and well-being",
    url: "https://www.who.int/news-room/fact-sheets/detail/newborns-reducing-mortality",
  },
  {
    title: "Government of India, National Health Mission — Newborn care guidance",
    url: "https://nhm.gov.in/images/pdf/programmes/maternal-health/guidelines/Revised_CEmONC_curriculum_2024-Part_2.pdf",
  },
];

/**
 * Only items with reviewStatus === "approved" are published publicly.
 * Unapproved medical instructions remain unpublished until signed off in writing
 * by a qualified paediatrician.
 */
export const PARENT_GUIDE_TOPICS: ParentGuideTopic[] = [
  {
    id: "preparing-home",
    title: "01. Preparing to Bring Baby Home",
    category: "Preparing to Bring Baby Home",
    summary:
      "Coming home with your baby is a special moment. A few simple preparations can help your family feel more comfortable and ready.",
    checklist: PREPARING_HOME_CHECKLIST.flatMap((g) => g.items.map((i) => i.text)),
    reviewStatus: "approved",
    isMedicalInstruction: false,
  },
  {
    id: "understanding-newborn",
    title: "02. Understanding Your Newborn",
    category: "Understanding Your Newborn",
    summary:
      "Newborns communicate through small cues. With time, you will become more familiar with your baby’s signals.",
    checklist: UNDERSTANDING_NEWBORN_REMEMBER,
    reviewStatus: "approved",
    isMedicalInstruction: false,
  },
  {
    id: "essential-care",
    title: "03. Essential Newborn Care",
    category: "Essential Newborn Care",
    summary:
      "Simple, gentle care helps protect your baby and supports a close bond between you.",
    checklist: ESSENTIAL_NEWBORN_CARE_CARDS.flatMap((c) => c.points),
    reviewStatus: "approved",
    isMedicalInstruction: false,
  },
  {
    id: "first-checkups",
    title: "04. Your Baby’s First Check-ups",
    category: "Your Baby’s First Check-ups",
    summary:
      "Regular check-ups help your care team follow your baby’s feeding, growth, health and development.",
    checklist: FIRST_CHECKUPS_KEEP_TRACK,
    reviewStatus: "approved",
    isMedicalInstruction: false,
  },
  {
    id: "seek-help",
    title: "05. When to Seek Medical Help",
    category: "When to Seek Medical Help",
    summary:
      "Trust your instincts. If your baby seems seriously unwell, do not wait for an online response. Seek urgent medical care.",
    checklist: SEEK_MEDICAL_HELP_SIGNS,
    reviewStatus: "approved",
    isMedicalInstruction: false,
  },
  {
    id: "unapproved-clinical-protocol-draft",
    title: "Clinical Fever & Medication Dosing Protocol (Draft)",
    category: "When to Seek Medical Help",
    summary: "Draft medical guidance awaiting formal paediatrician written review.",
    checklist: ["Pending written clinical sign-off — must remain unpublished."],
    reviewStatus: "pending_review",
    isMedicalInstruction: true,
  },
];

export interface HospitalClinicalGuidanceSlot {
  published: boolean;
  reviewerName?: string;
  reviewedAt?: string;
  sections: {
    heading: string;
    points: string[];
  }[];
}

/**
 * Remains unpublished (`published: false`) until written paediatrician
 * approval is obtained.
 */
export const HOSPITAL_APPROVED_CLINICAL_GUIDANCE: HospitalClinicalGuidanceSlot = {
  published: false,
  sections: [],
};

export function getPublishedParentTopics(): ParentGuideTopic[] {
  return PARENT_GUIDE_TOPICS.filter(
    (topic) => topic.reviewStatus === "approved"
  );
}
