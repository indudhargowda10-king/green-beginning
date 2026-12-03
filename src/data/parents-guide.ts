export type GuideReviewStatus = "approved" | "pending_review";

export type ParentGuideCategory =
  | "Mother’s Recovery & Wellbeing"
  | "Breastfeeding & Feeding Support"
  | "Preparing to Go Home"
  | "Everyday Newborn Care"
  | "Questions for Your Hospital Team";

export interface ParentGuideTopic {
  id: string;
  title: string;
  category: ParentGuideCategory;
  summary: string;
  checklist: string[];
  hospitalNote?: string;
  reviewStatus: GuideReviewStatus;
  approvedBy?: string;
  reviewedAt?: string;
  isMedicalInstruction: boolean;
}

export interface MotherCarePillar {
  id: string;
  badge: string;
  title: string;
  shortLine: string;
  subtitle: string;
  reassuranceLine: string;
  imageUrl?: string;
  imageAlt?: string;
  highlights: string[];
  careReminder: string;
  iconName: "heart" | "sparkles" | "sun" | "baby";
}

export interface EarlyMilestoneStage {
  id: string;
  timeframe: string;
  title: string;
  emotionalNote: string;
  momentsToNotice: string[];
  practicalFocus: string[];
}

export interface InteractiveChecklistItem {
  id: string;
  group: "Going Home" | "Mother’s Comfort" | "Baby’s First Week";
  label: string;
}

export interface PaediatricianQuestionItem {
  id: string;
  topic: "Newborn Care" | "Feeding & Growth" | "Mother’s Recovery" | "Follow-Up";
  question: string;
}

export const QUICK_COMFORT_TIPS = [
  {
    title: "Sip Water Every Feed",
    detail:
      "Keep a large water bottle and light nourishing snacks right beside where you nurse or feed your baby.",
  },
  {
    title: "Rest When Help Arrives",
    detail:
      "Let trusted family or friends handle meals, laundry and visitors so your energy goes toward resting and bonding.",
  },
  {
    title: "Skin-to-Skin Calm",
    detail:
      "Holding your baby against your chest helps soothe both of you and supports warm early bonding.",
  },
  {
    title: "Ask Your Care Team First",
    detail:
      "When unsure about a symptom or routine, save the question for your nurse, obstetrician or paediatrician instead of worrying alone.",
  },
];

export const MOTHER_CARE_PILLARS: MotherCarePillar[] = [
  {
    id: "mothers-recovery",
    badge: "For You, Mama",
    title: "Mother’s Recovery & Rest",
    shortLine: "Healing takes patience and warmth—let others carry the chores while you rest.",
    subtitle:
      "Your body just accomplished something extraordinary. Healing takes patience, warmth and unhurried rest.",
    reassuranceLine:
      "You do not have to bounce back in days—resting is an essential part of caring for your baby.",
    imageUrl: "/images/postpartum-rest-corner.jpg",
    imageAlt:
      "Sunlit home rest corner with warm herbal tea, folded cotton cloths and a small green plant",
    highlights: [
      "Keep water, pillows, phone charger and prescribed discharge items within easy arm’s reach of your bed or chair.",
      "Accept help with household chores and limit tiring visitors during the first week home.",
      "Move gently as advised by your maternity team, especially after stitches or a C-section.",
      "Keep your postnatal follow-up visit and follow only the recovery medicines written on your hospital discharge card.",
    ],
    careReminder:
      "Contact your obstetrician or maternity ward promptly if you notice fever, heavy bleeding, worsening pain, or anything that feels concerning.",
    iconName: "heart",
  },
  {
    id: "emotional-wellbeing",
    badge: "Heart & Mind",
    title: "Emotional Wellbeing",
    shortLine: "Tears, joy and tiredness often share the same hour—give yourself gentle grace.",
    subtitle:
      "Tears, tender feelings and sudden overwhelm are common in the first days as hormones shift and sleep fragments.",
    reassuranceLine:
      "Feeling deeply emotional does not mean you are failing—it means you are human and navigating a huge life transition.",
    highlights: [
      "Give yourself permission to say “Not today, thank you” to social visits when you feel tired.",
      "Take two slow, quiet minutes by a sunlit window whenever someone else can hold or watch your sleeping baby.",
      "Share honestly with your partner or a trusted family member how you are feeling each evening.",
      "Celebrate tiny wins: a peaceful feed, a warm shower, or simply making it calmly through the day.",
    ],
    careReminder:
      "If sadness, anxiety or hopelessness lasts beyond two weeks or feels heavy, please speak openly with your doctor or hospital care team—caring help is always available.",
    iconName: "sun",
  },
  {
    id: "breastfeeding-support",
    badge: "Feeding Comfort",
    title: "Breastfeeding & Feeding",
    shortLine: "A brand-new skill you and your baby learn together—slowly, one calm feed at a time.",
    subtitle:
      "Early feeding is a brand-new skill both you and your baby are learning together, one feed at a time.",
    reassuranceLine:
      "Calm positioning and early guidance make a world of difference—never hesitate to ask for hands-on help.",
    imageUrl: "/images/feeding-comfort.jpg",
    imageAlt:
      "Mother seated comfortably in soft morning light gently cradling and feeding her swaddled newborn",
    highlights: [
      "Bring your baby up to chest height using supportive cushions or folded blankets so your back and shoulders stay relaxed.",
      "Notice early hunger cues like rooting, lip-smacking or bringing hands to mouth before crying begins.",
      "Keep warm water and a soft cloth nearby at your favourite feeding spot.",
      "Ask your hospital nurse or lactation consultant to observe a feed before discharge if latching feels uncomfortable.",
    ],
    careReminder:
      "Reach out to your hospital lactation support or paediatrician if feeding feels persistently painful or if you are worried about wet diaper counts.",
    iconName: "sparkles",
  },
  {
    id: "newborn-bonding",
    badge: "Bonding & Care",
    title: "Newborn Care & Bonding",
    shortLine: "Your heartbeat, warm touch and familiar voice are your newborn’s safest place.",
    subtitle:
      "Your familiar voice, heartbeat and warm touch are your newborn’s safest place in the entire world.",
    reassuranceLine:
      "Simple everyday moments—holding, humming, gentle diaper changes—build lifelong trust.",
    imageUrl: "/images/mother-baby-bonding.jpg",
    imageAlt:
      "Newborn baby's tiny fingers gently holding a mother's finger in soft morning sunlight",
    highlights: [
      "Enjoy unhurried skin-to-skin holding in a warm, calm room whenever convenient.",
      "Place your baby to sleep on a firm, flat mattress free of loose pillows, toys or heavy blankets.",
      "Talk, hum or sing softly during diaper changes so your baby recognizes your soothing rhythm.",
      "Keep the umbilical cord area clean and dry, following your hospital’s exact bathing instructions.",
    ],
    careReminder:
      "Always follow the safe sleep and newborn care guidance reviewed with you by your attending paediatrician.",
    iconName: "baby",
  },
];

export const EARLY_MILESTONES: EarlyMilestoneStage[] = [
  {
    id: "first-days",
    timeframe: "Days 1–3 · Hospital & Going Home",
    title: "First Hellos & Safe Transition Home",
    emotionalNote:
      "A quiet, joyful beginning—learning your baby’s little stretches, yawns and soothing voice responses.",
    momentsToNotice: [
      "First calm skin-to-skin cuddles and your baby turning toward your familiar voice",
      "Tiny fingers curling tightly around yours during quiet awake moments",
      "Receiving your Green Baby Passport card as a living tribute to your baby’s birth",
    ],
    practicalFocus: [
      "Collect your hospital discharge summary, immunization record and follow-up date",
      "Ask your nurse any lingering questions about feeding, cord care or recovery",
      "Set up a quiet, sunlit corner at home for feeding and resting",
    ],
  },
  {
    id: "first-week",
    timeframe: "Days 4–10 · Settling Into Home Rhythms",
    title: "Finding Your Calm Home Rhythm",
    emotionalNote:
      "Things start feeling gentler as you recognize early hunger cues and settle into slower daily rhythms.",
    momentsToNotice: [
      "Longer moments of calm eye contact when your baby is held close",
      "Recognising sleepy vs. hungry cues with growing confidence",
      "Feeling supported by loved ones sharing meals and home care",
    ],
    practicalFocus: [
      "Attend your baby’s scheduled first-week newborn check-up",
      "Keep a hydrated, comfortable feeding and diaper-changing station within one-hand reach",
      "Check in on your own rest, stitches/healing and emotional wellbeing",
    ],
  },
  {
    id: "first-month",
    timeframe: "Weeks 2–4 · Growing Roots Together",
    title: "Growing Roots & Confidence Together",
    emotionalNote:
      "Just like your baby’s newly planted sapling, quiet roots are taking hold—you are growing together every day.",
    momentsToNotice: [
      "Steadier head-turning toward light, voices and gentle family sounds",
      "First brief tummy-time moments on your chest or a clean mat when awake",
      "Checking your Green Baby Passport to follow your baby’s tree status",
    ],
    practicalFocus: [
      "Bring your saved Paediatrician Questions list to your 1-month wellness visit",
      "Keep immunization dates and weight checks recorded safely in one folder",
      "Step outside briefly for fresh morning air when both you and baby feel ready",
    ],
  },
];

export const INTERACTIVE_PARENT_CHECKLIST: InteractiveChecklistItem[] = [
  {
    id: "chk-discharge-papers",
    group: "Going Home",
    label: "Discharge summary, vaccination card and follow-up date packed in one folder",
  },
  {
    id: "chk-passport-card",
    group: "Going Home",
    label: "Green Baby Passport access code or QR card saved safely",
  },
  {
    id: "chk-cotton-outfit",
    group: "Going Home",
    label: "Soft, breathable cotton layers ready for baby’s ride home",
  },
  {
    id: "chk-water-snacks",
    group: "Mother’s Comfort",
    label: "Water bottle, nourishing snacks and supportive pillows placed beside my feeding chair",
  },
  {
    id: "chk-helpline-saved",
    group: "Mother’s Comfort",
    label: "Hospital maternity helpline and paediatric clinic numbers saved on my phone",
  },
  {
    id: "chk-rest-boundary",
    group: "Mother’s Comfort",
    label: "Family helper lined up for meals/chores so I can rest between feeds",
  },
  {
    id: "chk-changing-basket",
    group: "Baby’s First Week",
    label: "One-handed changing basket stocked (diapers, soft cloths, mat, covered bin)",
  },
  {
    id: "chk-firm-sleep-space",
    group: "Baby’s First Week",
    label: "Firm, flat baby sleep space cleared of loose pillows and heavy blankets",
  },
];

export const PAEDIATRICIAN_QUESTIONS: PaediatricianQuestionItem[] = [
  {
    id: "pq-feeding-cues",
    topic: "Feeding & Growth",
    question:
      "How many wet and dirty diapers should we expect each day this week as a reassuring sign of good feeding?",
  },
  {
    id: "pq-latch-support",
    topic: "Feeding & Growth",
    question:
      "Who can we contact at the hospital if we need hands-on breastfeeding or latching support after going home?",
  },
  {
    id: "pq-umbilical-bath",
    topic: "Newborn Care",
    question:
      "How should we care for the umbilical cord stump and sponge-bathe until it falls off naturally?",
  },
  {
    id: "pq-warning-signs",
    topic: "Newborn Care",
    question:
      "Which specific signs in temperature, breathing, skin colour or alertness mean we should call the clinic immediately?",
  },
  {
    id: "pq-mother-healing",
    topic: "Mother’s Recovery",
    question:
      "What recovery milestones should I expect this week, and when is my postnatal follow-up visit?",
  },
  {
    id: "pq-postpartum-support",
    topic: "Mother’s Recovery",
    question:
      "Who can I reach out to if I experience persistent sadness, anxiety or emotional overwhelm after discharge?",
  },
  {
    id: "pq-vaccines-visit",
    topic: "Follow-Up",
    question:
      "When is our baby’s next routine check-up and immunization appointment, and what should we bring?",
  },
  {
    id: "pq-green-passport",
    topic: "Follow-Up",
    question:
      "Where can we find our Green Baby Passport link or code once our baby’s tree record is issued?",
  },
];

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
    id: "mothers-recovery-wellbeing",
    title: "Mother’s Postpartum Rest & Emotional Care",
    category: "Mother’s Recovery & Wellbeing",
    summary:
      "Warm, realistic reminders so your healing, hydration and emotional comfort stay protected too.",
    checklist: [
      "Keep water, pillows and light meals within reach wherever you rest or feed your baby.",
      "Accept practical help with housework and pause exhausting visitors during the first week.",
      "Share openly with trusted family or your doctor if early tearfulness lingers beyond two weeks.",
      "Follow only the medicines and wound-care steps listed on your hospital discharge card.",
    ],
    hospitalNote:
      "Contact your obstetrician promptly if you notice fever, heavy bleeding or worsening pain.",
    reviewStatus: "approved",
    approvedBy: "Editorial Mother Support Guide",
    reviewedAt: "2026-12-03",
    isMedicalInstruction: false,
  },
  {
    id: "breastfeeding-comfort-setup",
    title: "Breastfeeding Comfort & Early Feeding Rhythm",
    category: "Breastfeeding & Feeding Support",
    summary:
      "Practical positioning and comfort cues while you and your baby learn feeding together.",
    checklist: [
      "Use supportive pillows or folded blankets to bring your baby gently to chest height.",
      "Watch for calm early hunger cues such as rooting or bringing hands toward the mouth.",
      "Enjoy skin-to-skin warmth before and after feeds when comfortable.",
      "Ask your maternity nurse or lactation advisor for support early if latching feels sore.",
    ],
    reviewStatus: "approved",
    approvedBy: "Editorial Parent Support Guide",
    reviewedAt: "2026-12-03",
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
