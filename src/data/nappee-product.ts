export interface NappeeProductSpec {
  verifiedInfoAvailable: boolean;
  brandName: string;
  attribution: string;
  verifiedSummary?: string;
  availableSizes: {
    label: string;
    weightRange: string;
    notes?: string;
  }[];
  trialDetails?: {
    available: boolean;
    description: string;
  };
  verifiedProductImage?: {
    url: string;
    alt: string;
  };
}

/**
 * Product specifics remain in preview placeholder mode until verified product
 * sheets, sizes, and photography from Nappee Mysuru are added.
 */
export const NAPPEE_PRODUCT_INFO: NappeeProductSpec = {
  verifiedInfoAvailable: false,
  brandName: "Nappee Baby Diapers",
  attribution: "Powered by Nappee Mysuru",
  availableSizes: [],
  trialDetails: {
    available: false,
    description:
      "Verified hospital sample pack and trial distribution details will be published here once provided by Nappee Mysuru.",
  },
};
