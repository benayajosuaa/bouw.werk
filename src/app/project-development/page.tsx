import Image from "next/image";
import Link from "next/link";
import StudioFrame from "@/components/StudioFrame";
import Contact from "@/components/Contact";
import DevelopmentMotion from "@/components/DevelopmentMotion";
import { pageMetadata } from "@/config/metadata";

export const metadata = pageMetadata("/project-development");

const process = [
  ["01", "Opportunity Identification", "Membaca kondisi lokasi, kebutuhan pengguna, konteks lingkungan, dan tujuan pengembangan."],
  ["02", "Feasibility & Business Planning", "Mengkaji kemungkinan fungsi, kebutuhan pasar, biaya, sumber daya, dan pertimbangan finansial."],
  ["03", "Concept Development", "Merangkai konsep arsitektur dan bisnis sesuai kebutuhan serta potensi pengembangan."],
  ["04", "Design & Development Planning", "Menyusun perencanaan arsitektur, interior, lanskap, site plan, zoning, dan kebutuhan pembangunan sesuai ruang lingkup."],
  ["05", "Project Management", "Merencanakan tim, tanggung jawab, anggaran, waktu, koordinasi, dan identifikasi risiko."],
  ["06", "Business & Project Evaluation", "Meninjau kesesuaian konsep, penggunaan sumber daya, perkembangan pekerjaan, dan potensi keberlanjutan."],
];

const aspects = [
  ["Market & User", "Target pengguna, kebutuhan pasar, karakter calon pelanggan, dan positioning produk properti."],
  ["Financial Planning", "Estimasi biaya, alokasi anggaran, kebutuhan sumber daya, dan perencanaan finansial proyek."],
  ["Operational Management", "Struktur tim, pembagian tanggung jawab, koordinasi pekerjaan, manajemen waktu, dan risiko."],
  ["Marketing & Business Development", "Identitas produk, strategi pemasaran, komunikasi dengan calon pelanggan, dan peluang pengembangan bisnis."],
];

const outputs = [
  { title: "Architectural Output", items: "Architectural concept · Site plan · Masterplan · Space planning · Zoning · Design development" },
  { title: "Business Output", items: "Business concept · Market consideration · Target user identification · Preliminary cost planning · Business development strategy" },
  { title: "Project Management Output", items: "Project timeline · Team coordination plan · Resource planning · Risk identification · Development roadmap" },
];

const showcaseImage = {
  src: "/karya/project development/Pekutatan Jembrane Bali.webp",
  alt: "Visual arsitektur bangunan beratap organik di tepi kolam dengan lanskap tropis saat senja.",
  width: 737,
  height: 431,
};

export default function ProjectDevelopment() {
  return (
    <StudioFrame>
      <DevelopmentMotion />
      <div className="pd-page">
        <section className="wrap pd-hero" id="atas">
          <h1>Architecture Meets<br />Entrepreneurship.</h1>
          <div className="pd-intro" data-reveal>
            <div>
              <h2>Dari gagasan menuju proyek yang terencana.</h2>
            </div>
            <div className="pd-intro-copy">
              <p>Melalui pendekatan Archipreneur, BOUW.WERK menggabungkan kemampuan arsitektur dengan pola pikir kewirausahaan untuk mengembangkan sebuah gagasan menjadi proyek yang terencana.</p>
              <p>Kami tidak hanya mempertimbangkan bagaimana sebuah bangunan dirancang, tetapi juga melihat peluang pengembangannya, memahami kebutuhan pasar, menyusun perencanaan biaya, serta mengatur sumber daya dan tahapan pelaksanaannya.</p>
              <p>Mulai dari pengembangan konsep hingga perencanaan pembangunan, setiap keputusan mempertimbangkan aspek desain, kebutuhan pengguna, dan keberlanjutan bisnis.</p>
            </div>
          </div>
        </section>

        <section className="pd-thinking wrap section" aria-labelledby="pd-thinking-title">
          <div className="pd-section-head" data-reveal>
            <h2 id="pd-thinking-title">Design meets direction.</h2>
          </div>
          <div className="pd-thinking-grid">
            <article className="pd-thinking-side" data-reveal>
              <h3>Merancang berdasarkan tempat dan manusia.</h3>
              <p>Keputusan desain berangkat dari pemahaman lokasi dan kebutuhan pengguna, lalu diterjemahkan menjadi ruang yang berfungsi dan dapat dibangun.</p>
              <ul><li>Memahami kondisi dan potensi lokasi</li><li>Mengidentifikasi kebutuhan pengguna</li><li>Mengembangkan konsep arsitektur</li><li>Menentukan fungsi dan hubungan antarruang</li><li>Mempertimbangkan material dan konstruksi</li></ul>
            </article>
            <article className="pd-thinking-side pd-thinking-business" data-reveal>
              <h3>Menghubungkan peluang dengan pengelolaan.</h3>
              <p>Pertimbangan bisnis hadir bersama proses desain agar arah pengembangan memperhatikan pasar, sumber daya, dan pihak yang terlibat.</p>
              <ul><li>Mengidentifikasi peluang pengembangan</li><li>Memahami kebutuhan dan karakteristik pasar</li><li>Menentukan target pengguna</li><li>Mempertimbangkan biaya dan sumber daya</li><li>Mengembangkan strategi bisnis dan pemasaran</li><li>Mengelola hubungan klien dan pihak terkait</li></ul>
            </article>
          </div>
        </section>

        <section className="pd-process section" aria-labelledby="pd-process-title">
          <div className="wrap">
            <div className="pd-section-head" data-reveal>
              <h2 id="pd-process-title">Enam tahap pengembangan.</h2>
              <p>Urutan kerja disesuaikan dengan kebutuhan, skala, dan ruang lingkup proyek.</p>
            </div>
            <ol className="pd-timeline">
              {process.map(([num, title, text]) => <li key={num} data-reveal><span className="pd-step-num">{num}</span><span className="pd-step-marker" aria-hidden="true" /><h3>{title}</h3><p>{text}</p></li>)}
            </ol>
          </div>
        </section>

        <section className="wrap section pd-business" aria-labelledby="pd-business-title">
          <div className="pd-section-head" data-reveal>
            <h2 id="pd-business-title">Rencana desain dalam konteks nyata.</h2>
          </div>
          <div className="pd-business-layout">
            <div className="pd-aspects">{aspects.map(([title, text]) => <article key={title} data-reveal><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
          </div>
        </section>

        <section className="pd-output section" aria-labelledby="pd-output-title">
          <div className="wrap">
            <div className="pd-section-head" data-reveal>
              <h2 id="pd-output-title">Hasil kerja mengikuti ruang lingkup.</h2>
              <p>Dokumen dan keluaran disepakati bersama sesuai kebutuhan masing-masing proyek. Daftar ini menggambarkan kemungkinan hasil pekerjaan, bukan paket tetap.</p>
            </div>
            <div className="pd-outputs">{outputs.map(({ title, items }) => <article key={title} data-reveal><h3>{title}</h3><p>{items}</p></article>)}</div>
          </div>
        </section>

        <section className="wrap section pd-showcase" aria-labelledby="pd-showcase-title">
          <div className="pd-showcase-intro" data-reveal>
            <div><h2 id="pd-showcase-title">Visual untuk membuka percakapan.</h2></div>
            <p>Visual berikut tersedia sebagai ilustrasi pendekatan pengembangan. Visual ini bukan dokumentasi kondisi tapak, hasil analisis, proposal, atau proyek tertentu.</p>
          </div>
          <figure className="pd-showcase-visual" data-reveal><Image src={showcaseImage.src} alt={showcaseImage.alt} width={showcaseImage.width} height={showcaseImage.height} sizes="(max-width: 700px) 90vw, 92vw" /><figcaption><span>Visual pengembangan / Pekutatan, Jembrane, Bali</span><span>Visual konseptual</span></figcaption></figure>
        </section>

        <section className="pd-contact-cta" data-reveal>
          <div className="wrap pd-cta-inner"><h2>Have an Idea to Develop?</h2><p>Setiap proyek dimulai dari sebuah gagasan. Mari membahas potensi, arah pengembangan, kebutuhan desain dan pertimbangan bisnis untuk menyusun langkah pengembangan proyek Anda.</p><Link className="text-link" href="#kontak-pd">Diskusikan Ide Proyek ↗</Link></div>
        </section>
        <Contact development />
      </div>
    </StudioFrame>
  );
}
