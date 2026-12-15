const domain = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const brand = process.env.NEXT_PUBLIC_BUSINESS_NAME?.trim();
const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "";
const demo = process.env.NEXT_PUBLIC_DEMO_MODE !== "false";

export const site = {
  name: brand || "BOUW.WERK",
  domain:
    domain && /^https:\/\/[a-z0-9.-]+\/?$/i.test(domain)
      ? new URL(domain).origin
      : "",
  phone: /^[1-9]\d{7,14}$/.test(phone) ? phone : "",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
  areas: ["Jakarta Selatan", "Bintaro"],
  description:
    "Jasa arsitek dan desain interior untuk hunian di Jakarta Selatan dan Bintaro. Lihat portofolio desain rumah dan diskusikan kebutuhan proyek Anda.",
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
