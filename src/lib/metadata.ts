import type { Metadata } from "next";

interface BuildMetadataArgs {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  noIndex = false,
}: BuildMetadataArgs): Metadata {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";
  const basePath =
    process.env.GITHUB_PAGES === "true"
      ? "/green-beginning"
      : process.env.NEXT_PUBLIC_BASE_PATH?.trim() || "";
  const fullTitle =
    path === "/" ? title : `${title} | Green Beginning`;

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(siteUrl),
    alternates: noIndex ? undefined : { canonical: path },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          nocache: true,
          googleBot: {
            index: false,
            follow: false,
            noimageindex: true,
          },
        }
      : {
          index: true,
          follow: true,
        },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: "Green Beginning — Powered by Nappee Mysuru",
      type: "website",
      locale: "en_IN",
      images: [
        {
          url: `${basePath}/images/hero-sapling.jpg`,
          width: 1200,
          height: 800,
          alt: "Green Beginning — A Greener Beginning for Every New Life",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${basePath}/images/hero-sapling.jpg`],
    },
  };
}
