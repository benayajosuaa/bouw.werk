import type { Metadata } from "next";
import { site, indexable, developmentIndexable } from "./site";

export function pageMetadata(route: "/" | "/project-development"): Metadata {
  const home = route === "/";
  const ready = home ? indexable : developmentIndexable;
  const title = home
    ? "Jasa Arsitek & Desain Interior Bintaro | BOUW.WERK"
    : "Jasa Pengembangan Proyek Properti | BOUW.WERK";
  const description = home
    ? site.description
    : "Kembangkan potensi lahan dan rencana properti bersama BOUW.WERK melalui pendekatan Archipreneur, dari analisis lokasi hingga perencanaan proyek.";
  const url = site.domain + (home ? "/" : route);
  return {
    title,
    description,
    robots: { index: ready, follow: ready },
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      siteName: site.name,
      locale: "id_ID",
      type: "website",
      url,
      images: [
        {
          url: site.domain +
            (home ? "/about-us/fasad-rumah.webp" : "/pd/overview.webp"),
          alt: home
            ? "Fasad rumah oleh BOUW.WERK"
            : "Visual pendekatan Project Development BOUW.WERK",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [site.domain + (home ? "/about-us/fasad-rumah.webp" : "/pd/overview.webp")],
    },
  };
}
