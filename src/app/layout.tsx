import localFont from "next/font/local";
import type { Metadata } from "next";
import { site } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  applicationName: site.name,
};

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
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={inter.variable + " " + mono.variable}>
      <body>{children}</body>
    </html>
  );
}
