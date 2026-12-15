import type { Metadata } from "next";
import localFont from "next/font/local";
import { site, indexable } from "@/config/site";
import "./globals.css";

const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--inter",
  weight: "100 900",
});
const mono = localFont({
  src: "../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2",
  variable: "--mono",
  weight: "400",
});
const title =
  "Jasa Arsitek & Desain Interior Jakarta Selatan dan Bintaro | " + site.name;
export const metadata: Metadata = {
  title,
  description: site.description,
  robots: { index: indexable, follow: indexable },
  ...(site.domain && {
    metadataBase: new URL(site.domain),
    alternates: { canonical: site.domain },
  }),
  openGraph: {
    title,
    description: site.description,
    locale: "id_ID",
    type: "website",
    siteName: site.name,
    ...(site.domain && {
      url: site.domain,
      images: [site.domain + "/lainnya/1.jpeg"],
    }),
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={inter.variable + " " + mono.variable}>
      <body>{children}</body>
    </html>
  );
}
