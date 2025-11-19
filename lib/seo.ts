import type { Metadata } from "next";
import { site } from "./site";

const base = process.env.NEXT_PUBLIC_SITE_URL || site.url;

export const defaultMetadata: Metadata = {
  metadataBase: new URL(base),
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
  description:
    "Pièces en céramique faites à la main : tasses, bols, vases et objets du quotidien.",
  openGraph: {
    type: "website",
    url: base,
    title: site.name,
    description:
      "Atelier de céramique artisanale : pièces uniques tournées et émaillées à la main.",
    siteName: site.name,
    images: [
      {
        url: `${base}/images/nappy-hero-1.png`,
        width: 1200,
        height: 630,
        alt: "Pièces de céramique Nappy Pottery",
      },
    ],
  },
};

export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "Brand",
  name: site.name,
  url: base,
  sameAs: [site.instagram],
};
