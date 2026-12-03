export type DisposalContext = "home" | "hospital";

export interface DisposalStep {
  stepNumber: number;
  title: string;
  instruction: string;
  illustrationType: "fold" | "seal" | "bin" | "wash";
}

export interface DisposalGuideData {
  context: DisposalContext;
  tabLabel: string;
  heading: string;
  subtitle: string;
  reviewStatus: "reviewed" | "sample_pending_local_rules";
  localRulesNote: string;
  steps: DisposalStep[];
}

export const SAFE_DISPOSAL_GUIDES: Record<DisposalContext, DisposalGuideData> = {
  home: {
    context: "home",
    tabLabel: "At Home",
    heading: "Safe Home Diaper Disposal",
    subtitle:
      "Four hygienic steps for everyday home disposal aligned with domestic sanitary waste segregation.",
    reviewStatus: "sample_pending_local_rules",
    localRulesNote:
      "Editable Local Rules Slot: Update this section to match your municipal corporation’s domestic sanitary waste collection rules (for example, wrapping and marking sanitary waste separately for door-to-door collection in Mysuru).",
    steps: [
      {
        stepNumber: 1,
        title: "Empty Solids Safely",
        instruction:
          "If possible, gently shake or tip solid waste into the toilet before rolling the diaper.",
        illustrationType: "fold",
      },
      {
        stepNumber: 2,
        title: "Fold & Fasten Securely",
        instruction:
          "Roll the diaper inward from front to back and fasten the side tabs tightly so it stays compact.",
        illustrationType: "seal",
      },
      {
        stepNumber: 3,
        title: "Wrap & Segregate",
        instruction:
          "Wrap the rolled diaper in newspaper or a designated wrapper/bag and place it in a covered domestic sanitary waste bin—never flush diapers or wipes.",
        illustrationType: "bin",
      },
      {
        stepNumber: 4,
        title: "Wash Hands Thoroughly",
        instruction:
          "Wash your hands with soap and clean water for at least 20 seconds after every disposal.",
        illustrationType: "wash",
      },
    ],
  },
  hospital: {
    context: "hospital",
    tabLabel: "At the Hospital",
    heading: "Hospital Ward & Maternity Disposal",
    subtitle:
      "Follow maternity ward infection-control and colour-coded bin protocols at all times.",
    reviewStatus: "sample_pending_local_rules",
    localRulesNote:
      "Editable Hospital Procedure Slot: Participating hospitals can customize these steps to match their biomedical/sanitary waste colour-coding and ward signage once reviewed by the hospital infection-control team.",
    steps: [
      {
        stepNumber: 1,
        title: "Check Ward Bin Labels",
        instruction:
          "Look for the clearly marked soiled-diaper or sanitary/biomedical waste bin beside the ward changing area—ask a nurse if unsure.",
        illustrationType: "bin",
      },
      {
        stepNumber: 2,
        title: "Fold Inward Before Leaving Bedside",
        instruction:
          "Fold the soiled diaper neatly inward and secure the tabs so nothing leaks on the way to the bin.",
        illustrationType: "fold",
      },
      {
        stepNumber: 3,
        title: "Keep Out of General Recyclables",
        instruction:
          "Never place used diapers in general paper/plastic recycling bins or washroom toilets.",
        illustrationType: "seal",
      },
      {
        stepNumber: 4,
        title: "Sanitize or Wash Hands",
        instruction:
          "Use the ward handwash sink or alcohol hand rub immediately after closing the bin lid.",
        illustrationType: "wash",
      },
    ],
  },
};

export const DISPOSAL_ENVIRONMENTAL_NOTE =
  "Environmental guidance on this page stays strictly aligned with verified product disclosures and local waste-handling infrastructure. Do not assume flushability or home compostability unless explicitly verified on the product packaging.";
