import type { Metadata } from "next";

interface BuildMetadataArgs {
  title: string;
  description: string;
  path: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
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
    alternates: { canonical: path },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: "Green Beginning — Parisara Samrakshana Foundation",
      type: "website",
      locale: "en_IN",
      images: [
        {
          url: `${basePath}/images/family-planting-hero.jpg`,
          width: 1200,
          height: 800,
          alt: "Parents holding their newborn baby while planting a tree sapling — Green Beginning",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${basePath}/images/family-planting-hero.jpg`],
    },
  };
}
