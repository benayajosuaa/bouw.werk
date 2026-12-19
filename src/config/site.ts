const brand = process.env.NEXT_PUBLIC_BUSINESS_NAME?.trim();
const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "";
const demoSetting = process.env.NEXT_PUBLIC_DEMO_MODE?.trim().toLowerCase();
const demo =
  demoSetting === "true" ||
  (demoSetting !== "false" && process.env.NODE_ENV !== "production");

const testPhone = "6281263110320";
export const studioStats: { projects: number | null; years: number | null } = {
  projects: 50,
  years: 20,
};
export const site = {
  name: brand || "BOUW.WERK",
  // Canonicals and social metadata always point to the official production
  // origin. Demo mode is the only homepage indexing gate.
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
export const indexable = !demo;

export const developmentIndexable =
  indexable && process.env.NEXT_PUBLIC_PD_PUBLICATION_READY === "true";
