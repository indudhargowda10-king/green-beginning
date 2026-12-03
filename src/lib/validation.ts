import type { HospitalListing } from "@/data/hospitals";
import type { TreePlantationUpdate } from "@/data/tree-updates";

export interface FeedbackFormInput {
  fit: string;
  comfort: string;
  overallExperience: string;
  diaperSize?: string;
  comments?: string;
  wantsReply: boolean;
  contactName?: string;
  contactDetail?: string;
}

export interface HospitalEnquiryInput {
  hospitalName: string;
  locality: string;
  contactPerson: string;
  emailOrPhone: string;
  monthlyBirthsEstimate?: string;
  notes?: string;
}

export type ValidationResult<T> =
  | { valid: true; data: T }
  | { valid: false; errors: Record<string, string> };

/**
 * Sanitizes and validates a hospital-issued Green Baby Passport access code.
 * Rejects URLs, emails, spaces, or overly short/long tokens so PII is never embedded.
 */
export function validatePassportCode(rawCode: string): {
  valid: boolean;
  normalized: string;
  error?: string;
} {
  const normalized = rawCode.trim().toUpperCase();
  if (!normalized) {
    return {
      valid: false,
      normalized,
      error: "Please enter the access code printed on your hospital card.",
    };
  }
  if (!/^[A-Z0-9-]{6,24}$/.test(normalized)) {
    return {
      valid: false,
      normalized,
      error:
        "Access codes use 6–24 letters, numbers or hyphens (for example, GB-MYS-2026-0142).",
    };
  }
  return { valid: true, normalized };
}

export function validateFeedbackForm(
  input: FeedbackFormInput
): ValidationResult<FeedbackFormInput> {
  const errors: Record<string, string> = {};

  if (!input.fit.trim()) {
    errors.fit = "Please select how the diaper fit felt.";
  }
  if (!input.comfort.trim()) {
    errors.comfort = "Please rate overall comfort on your baby’s skin.";
  }
  if (!input.overallExperience.trim()) {
    errors.overallExperience = "Please choose an overall experience rating.";
  }

  if (input.wantsReply) {
    if (!input.contactName?.trim()) {
      errors.contactName =
        "Please enter your name so our team knows how to address our reply.";
    }
    if (!input.contactDetail?.trim() || input.contactDetail.trim().length < 5) {
      errors.contactDetail =
        "Please provide a valid phone number or email address for a reply.";
    }
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: {
      fit: input.fit.trim(),
      comfort: input.comfort.trim(),
      overallExperience: input.overallExperience.trim(),
      diaperSize: input.diaperSize?.trim() || undefined,
      comments: input.comments?.trim() || undefined,
      wantsReply: input.wantsReply,
      contactName: input.wantsReply ? input.contactName?.trim() : undefined,
      contactDetail: input.wantsReply ? input.contactDetail?.trim() : undefined,
    },
  };
}

export function validateHospitalEnquiry(
  input: HospitalEnquiryInput
): ValidationResult<HospitalEnquiryInput> {
  const errors: Record<string, string> = {};

  if (!input.hospitalName.trim() || input.hospitalName.trim().length < 3) {
    errors.hospitalName = "Please enter the hospital or maternity centre name.";
  }
  if (!input.locality.trim()) {
    errors.locality = "Please enter the locality or city.";
  }
  if (!input.contactPerson.trim()) {
    errors.contactPerson = "Please enter a coordinator or contact person name.";
  }
  if (!input.emailOrPhone.trim() || input.emailOrPhone.trim().length < 6) {
    errors.emailOrPhone =
      "Please enter an official hospital email or phone number.";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: {
      hospitalName: input.hospitalName.trim(),
      locality: input.locality.trim(),
      contactPerson: input.contactPerson.trim(),
      emailOrPhone: input.emailOrPhone.trim(),
      monthlyBirthsEstimate: input.monthlyBirthsEstimate?.trim() || undefined,
      notes: input.notes?.trim() || undefined,
    },
  };
}

export function filterHospitals(
  hospitals: HospitalListing[],
  searchQuery: string,
  locality: string
): HospitalListing[] {
  const q = searchQuery.trim().toLowerCase();
  return hospitals.filter((hospital) => {
    if (!hospital.approved) return false;
    const matchesLocality =
      !locality || locality === "all" || hospital.locality === locality;
    const matchesSearch =
      !q ||
      hospital.name.toLowerCase().includes(q) ||
      hospital.locality.toLowerCase().includes(q) ||
      hospital.address.toLowerCase().includes(q);
    return matchesLocality && matchesSearch;
  });
}

export function filterTreeUpdates(
  updates: TreePlantationUpdate[],
  species: string,
  location: string
): TreePlantationUpdate[] {
  return updates.filter((item) => {
    if (!item.published) return false;
    const matchesSpecies =
      !species || species === "all" || item.species === species;
    const matchesLocation =
      !location || location === "all" || item.location === location;
    return matchesSpecies && matchesLocation;
  });
}
