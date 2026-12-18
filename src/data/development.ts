// Sumber pengantar: docs/prompt-3.md, G. Ilustrasi hanya menjelaskan layanan.
// Nama berkas visual bukan bukti tapak, status, hasil kajian atau fasilitas suatu proyek.
export const developmentCover = {
  src: "/pd/overview.webp",
  alt: "Ilustrasi kawasan dengan bangunan beratap miring di antara pepohonan dekat pantai.",
  caption: "Ilustrasi pengembangan kawasan",
  width: 1536,
  height: 1024,
};
export interface PublishedSection {
  heading: string;
  text: string;
  source: string; // Dokumen yang disetujui untuk publikasi dan halaman rujukan.
}
export const publishedSections: PublishedSection[] = [];
