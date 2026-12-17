export interface SiteIntegrationStatus {
  showSampleData: boolean;
  isPassportBackendConfigured: boolean;
  isFeedbackConfigured: boolean;
  isHospitalEnquiryConfigured: boolean;
  contactUrl: string;
  privacyUrl: string;
  siteUrl: string;
  nappeeLogoPath: string;
  parisaraLogoPath: string;
}

export function withBasePath(assetPath: string): string {
  if (!assetPath) return assetPath;
  if (
    assetPath.startsWith("http://") ||
    assetPath.startsWith("https://") ||
    assetPath.startsWith("data:")
  ) {
    return assetPath;
  }
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim() || "";
  if (!basePath || assetPath.startsWith(`${basePath}/`)) {
    return assetPath;
  }
  const normalized = assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
  return `${basePath}${normalized}`;
}

/**
 * Server-safe configuration flags.
 * Live endpoints default to unconfigured so preview deployments never fabricate
 * live form submissions or hospital passport lookups.
 */
export function getServerSiteConfig(): SiteIntegrationStatus {
  const isProduction = process.env.NODE_ENV === "production";
  const envSampleFlag = process.env.NEXT_PUBLIC_SHOW_SAMPLE_DATA;

  const showSampleData =
    envSampleFlag === "true"
      ? true
      : envSampleFlag === "false"
        ? false
        : !isProduction;

  const basePath =
    process.env.GITHUB_PAGES === "true"
      ? "/green-beginning"
      : process.env.NEXT_PUBLIC_BASE_PATH?.trim() || "";

  return {
    showSampleData,
    isPassportBackendConfigured: Boolean(
      process.env.PASSPORT_API_URL && process.env.PASSPORT_API_URL.trim().length > 0
    ),
    isFeedbackConfigured: Boolean(
      process.env.FEEDBACK_WEBHOOK_URL &&
        process.env.FEEDBACK_WEBHOOK_URL.trim().length > 0
    ),
    isHospitalEnquiryConfigured: Boolean(
      process.env.HOSPITAL_ENQUIRY_WEBHOOK_URL &&
        process.env.HOSPITAL_ENQUIRY_WEBHOOK_URL.trim().length > 0
    ),
    contactUrl: process.env.NEXT_PUBLIC_CONTACT_URL?.trim() || "",
    privacyUrl: process.env.NEXT_PUBLIC_PRIVACY_URL?.trim() || "",
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000",
    nappeeLogoPath: `${basePath}/images/nappee-logo.jpg`,
    parisaraLogoPath: `${basePath}/images/parisara-logo.jpg`,
  };
}
