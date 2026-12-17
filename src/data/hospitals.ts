export interface HospitalListing {
  id: string;
  name: string;
  locality: string;
  address: string;
  phone?: string;
  websiteUrl?: string;
  directionsUrl?: string;
  participationInfo?: string;
  logoUrl?: string;
  approved: boolean;
  logoApproved: boolean;
  isSample: boolean;
}

/**
 * Publish hospital names and logos ONLY after explicit hospital approval (`approved: true`).
 * Currently empty because no hospitals are onboarded yet.
 *
 * Example entry once onboarded and approved:
 * {
 *   id: "hosp-mysuru-example",
 *   name: "Approved Hospital Name",
 *   locality: "Locality",
 *   address: "Full street address, Mysuru",
 *   phone: "+91 ...",
 *   directionsUrl: "https://maps.google.com/?q=...",
 *   participationInfo: "Issues Green Baby Passport QR cards at discharge.",
 *   approved: true,
 *   logoApproved: false,
 *   isSample: false,
 * }
 */
export const HOSPITAL_LISTINGS: HospitalListing[] = [];

export function filterPublishedHospitals(
  listings: HospitalListing[],
  options: { includeSample: boolean }
): HospitalListing[] {
  return listings.filter(
    (hospital) =>
      hospital.approved && (options.includeSample || !hospital.isSample)
  );
}

export function getPublishedHospitals(options: {
  includeSample: boolean;
}): HospitalListing[] {
  return filterPublishedHospitals(HOSPITAL_LISTINGS, options);
}
