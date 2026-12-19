const domain = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const brand = process.env.NEXT_PUBLIC_BUSINESS_NAME?.trim();
const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "";
const demo = process.env.NEXT_PUBLIC_DEMO_MODE !== "false";

const testPhone = "6281263110320";
export const studioStats: { projects: number | null; years: number | null } = {
  projects: 50,
  years: 20,
};
export const site = {
  name: brand || "BOUW.WERK",
  // Canonicals and social metadata always point to the official production
  // origin. Indexing still requires the explicit production checks below.
  domain: "https://www.bouwwerk.my.id",
  phone: phone !== testPhone && /^[1-9]\d{7,14}$/.test(phone) ? phone : "",
  demoWhatsapp: testPhone,
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
  baseLocation: "Bintaro",
  verifiedServiceAreas: [] as string[],
  targetSearchMarkets: [
    "Bintaro",
    "Tangerang Selatan",
    "Jakarta Selatan",
    "Jabodetabek",
  ],
  services: [
    "Arsitektur",
    "Desain interior",
    "Desain lanskap",
    "Project Development",
  ],
  description:
    "BOUW.WERK adalah studio arsitektur di Bintaro yang menyediakan jasa desain interior, desain lanskap, dan pengembangan proyek properti.",
  message:
    "Halo, saya tertarik dengan jasa arsitektur dan desain interior. Saya ingin berkonsultasi mengenai rencana proyek saya di [lokasi].",
  demo,
};
export const indexable = Boolean(
  !demo &&
  brand &&
  domain && /^https:\/\/[a-z0-9.-]+\/?$/i.test(domain) &&
  new URL(domain).origin === site.domain &&
  site.phone &&
  process.env.NEXT_PUBLIC_BUSINESS_VERIFIED === "true",
);

export const developmentIndexable =
  indexable && process.env.NEXT_PUBLIC_PD_PUBLICATION_READY === "true";
