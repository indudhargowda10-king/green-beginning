export interface SiteIntegrationStatus {
  isPassportBackendConfigured: boolean;
  isHospitalEnquiryConfigured: boolean;
  whatsappNumber: string;
  whatsappUrl: string;
  contactEmail: string;
  contactUrl: string;
  privacyUrl: string;
  siteUrl: string;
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

export function buildWhatsAppUrl(rawNumber: string, message: string): string {
  const digits = rawNumber.replace(/[^0-9]/g, "");
  if (!digits) return "";
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function getServerSiteConfig(): SiteIntegrationStatus {
  const basePath =
    process.env.GITHUB_PAGES === "true"
      ? "/green-beginning"
      : process.env.NEXT_PUBLIC_BASE_PATH?.trim() || "";

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "";
  const whatsappUrl = buildWhatsAppUrl(
    whatsappNumber,
    "Hello Parisara Samrakshana Foundation, I have a question about the Green Beginning initiative."
  );

  return {
    isPassportBackendConfigured: Boolean(
      process.env.PASSPORT_API_URL && process.env.PASSPORT_API_URL.trim().length > 0
    ),
    isHospitalEnquiryConfigured: Boolean(
      process.env.HOSPITAL_ENQUIRY_WEBHOOK_URL &&
        process.env.HOSPITAL_ENQUIRY_WEBHOOK_URL.trim().length > 0
    ),
    whatsappNumber,
    whatsappUrl,
    contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "",
    contactUrl: process.env.NEXT_PUBLIC_CONTACT_URL?.trim() || "",
    privacyUrl: process.env.NEXT_PUBLIC_PRIVACY_URL?.trim() || "",
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000",
    parisaraLogoPath: `${basePath}/images/parisara-logo.jpg`,
  };
}
