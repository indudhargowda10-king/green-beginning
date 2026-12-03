export type GuideReviewStatus = "approved" | "pending_review";

export interface ParentGuideTopic {
  id: string;
  title: string;
  category:
    | "Preparing to Go Home"
    | "Everyday Newborn Care"
    | "Questions for Your Hospital Team";
  summary: string;
  checklist: string[];
  hospitalNote?: string;
  reviewStatus: GuideReviewStatus;
  approvedBy?: string;
  reviewedAt?: string;
  isMedicalInstruction: boolean;
}

/**
 * Only items with reviewStatus === "approved" are published publicly.
 * Unapproved medical instructions remain unpublished until signed off by a
 * participating hospital's clinical team.
 */
export const PARENT_GUIDE_TOPICS: ParentGuideTopic[] = [
  {
    id: "going-home-bag",
    title: "Discharge Day & Preparing to Go Home",
    category: "Preparing to Go Home",
    summary:
      "Simple practical reminders for a calm transition from the maternity ward to your home.",
    checklist: [
      "Keep your discharge summary, vaccination schedule and Green Baby Passport card together in one folder.",
      "Dress your baby in breathable cotton layers suited to the weather during the ride home.",
      "Confirm your first follow-up appointment date and emergency contact number before leaving the ward.",
      "Set up a quiet, well-ventilated changing and sleeping corner at home ahead of arrival.",
    ],
    hospitalNote:
      "Ask your nurse to walk you through any hospital-specific discharge papers before departure.",
    reviewStatus: "approved",
    approvedBy: "Editorial & Hospital Onboarding Checklist",
    reviewedAt: "2026-10-01",
    isMedicalInstruction: false,
  },
  {
    id: "home-changing-station",
    title: "Setting Up a Calm Home Changing Corner",
    category: "Preparing to Go Home",
    summary:
      "Keep everything within one-handed reach so early-morning and late-night changes stay stress-free.",
    checklist: [
      "Place clean diapers, soft cotton cloths or gentle wipes, and a clean changing mat on a flat, waist-high or floor-safe surface.",
      "Keep a covered bin lined with a bag nearby for wrapped used diapers.",
      "Never leave your baby unattended on an elevated surface — keep one hand gently on your baby at all times.",
      "Wash or sanitize your hands before and after each change.",
    ],
    reviewStatus: "approved",
    approvedBy: "Editorial Parent Support Guide",
    reviewedAt: "2026-10-01",
    isMedicalInstruction: false,
  },
  {
    id: "everyday-comfort-rhythms",
    title: "Everyday Newborn Comfort & Hygiene Basics",
    category: "Everyday Newborn Care",
    summary:
      "Gentle daily care habits that help parents settle into a steady rhythm during the first weeks.",
    checklist: [
      "Check your baby’s diaper every 2–3 hours, or promptly after feeding and bowel movements.",
      "Pat the diaper area dry gently with a clean soft cloth instead of rubbing delicate skin.",
      "Allow a few minutes of diaper-free air time on a clean towel in a warm room when convenient.",
      "Keep fragrances, strong detergents and loose bedding away from your baby’s sleeping area.",
    ],
    reviewStatus: "approved",
    approvedBy: "Editorial Parent Support Guide",
    reviewedAt: "2026-10-01",
    isMedicalInstruction: false,
  },
  {
    id: "questions-for-team",
    title: "Questions to Ask Your Hospital Team Before Leaving",
    category: "Questions for Your Hospital Team",
    summary:
      "Keep this list handy during doctor and nurse rounds so nothing slips your mind when you are tired.",
    checklist: [
      "Which signs in feeding, wet diapers or temperature mean we should call the clinic right away?",
      "Who is our 24-hour contact person or helpline after discharge?",
      "When is our baby’s next routine check-up and immunization visit?",
      "How should we care for the umbilical cord stump and sponge-bathe until it heals?",
      "Where can we find our Green Baby Passport code or link once our tree record is issued?",
    ],
    hospitalNote:
      "Always follow the written instructions provided by your attending paediatrician or obstetrician.",
    reviewStatus: "approved",
    approvedBy: "Hospital Communication Checklist",
    reviewedAt: "2026-10-01",
    isMedicalInstruction: false,
  },
  {
    id: "unapproved-clinical-protocol-draft",
    title: "Clinical Fever & Medication Dosing Protocol (Draft)",
    category: "Everyday Newborn Care",
    summary: "Draft medical guidance awaiting formal hospital paediatric board review.",
    checklist: ["Pending clinical sign-off — must remain unpublished."],
    reviewStatus: "pending_review",
    isMedicalInstruction: true,
  },
];

export interface HospitalClinicalGuidanceSlot {
  published: boolean;
  hospitalName?: string;
  reviewedAt?: string;
  sections: {
    heading: string;
    points: string[];
  }[];
}

/**
 * Dedicated slot for hospital-approved medical/clinical instructions.
 * Remains unpublished (`published: false`) until a participating hospital supplies
 * signed-off guidance.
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
