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
  domain:
    domain && /^https:\/\/[a-z0-9.-]+\/?$/i.test(domain)
      ? new URL(domain).origin
      : "",
  phone: phone !== testPhone && /^[1-9]\d{7,14}$/.test(phone) ? phone : "",
  demoWhatsapp: testPhone,
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
  areas: ["Bintaro"],
  description:
    "Kenali BOUW.WERK, studio arsitektur dan desain interior di Bintaro. Lihat karya arsitektur, interior, dan lanskap atau diskusikan rencana proyek Anda.",
  message:
    "Halo, saya tertarik dengan jasa arsitektur dan desain interior. Saya ingin berkonsultasi mengenai rencana proyek saya di [lokasi].",
  demo,
};
export const indexable = Boolean(
  !demo &&
  brand &&
  site.domain &&
  site.phone &&
  process.env.NEXT_PUBLIC_BUSINESS_VERIFIED === "true",
);

export const developmentIndexable =
  indexable && process.env.NEXT_PUBLIC_PD_PUBLICATION_READY === "true";
