import type { Metadata } from "next";
import { site, indexable, developmentIndexable } from "./site";

export function pageMetadata(route: "/" | "/project-development"): Metadata {
  const home = route === "/";
  const ready = home ? indexable : developmentIndexable;
  const title =
    (home
      ? "Jasa Arsitek dan Desain Interior di Bintaro"
      : "Project Development") +
    " – " +
    site.name;
  const description = home
    ? site.description
    : "Pelajari pendekatan pengembangan properti dari kajian lokasi dan eksplorasi konsep hingga perencanaan finansial. Diskusikan rencana Anda dengan BOUW.WERK.";
  const url = site.domain && site.domain + route;
  return {
    title,
    description,
    robots: { index: ready, follow: ready },
    ...(url && { alternates: { canonical: url } }),
    openGraph: {
      title,
      description,
      siteName: site.name,
      locale: "id_ID",
      type: "website",
      ...(url && {
        url,
        images: [
          site.domain +
            (home ? "/about-us/fasad-rumah.webp" : "/pd/overview.webp"),
        ],
      }),
    },
  };
}
