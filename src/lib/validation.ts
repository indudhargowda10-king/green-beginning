import type { HospitalListing } from "@/data/hospitals";
import type { TreePlantationUpdate } from "@/data/tree-updates";

export interface HospitalEnquiryInput {
  hospitalName: string;
  address: string;
  coordinator: string;
  phone: string;
  email: string;
}

export type ValidationResult<T> =
  | { valid: true; data: T }
  | { valid: false; errors: Record<string, string> };

export function validateHospitalEnquiry(
  input: HospitalEnquiryInput
): ValidationResult<HospitalEnquiryInput> {
  const errors: Record<string, string> = {};

  if (!input.hospitalName.trim() || input.hospitalName.trim().length < 3) {
    errors.hospitalName = "Please enter the hospital or maternity centre name.";
  }
  if (!input.address.trim() || input.address.trim().length < 4) {
    errors.address = "Please enter the hospital address or locality.";
  }
  if (!input.coordinator.trim()) {
    errors.coordinator = "Please enter a coordinator name.";
  }
  if (!input.phone.trim() || input.phone.trim().length < 7) {
    errors.phone = "Please enter a valid contact phone number.";
  }
  if (!input.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: {
      hospitalName: input.hospitalName.trim(),
      address: input.address.trim(),
      coordinator: input.coordinator.trim(),
      phone: input.phone.trim(),
      email: input.email.trim(),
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
