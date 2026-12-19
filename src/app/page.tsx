import Image from "next/image";
import Link from "next/link";
import { site, indexable } from "@/config/site";
import { pageMetadata } from "@/config/metadata";
import { faq } from "@/data/studio";
import { Accordion } from "@/components/Editorial";
import StudioFrame from "@/components/StudioFrame";
import VideoCover from "@/components/sections/VideoCover";
import ProjectGallery from "@/components/sections/ProjectGallery";
import Services from "@/components/sections/Services";
import VisualRoadmap from "@/components/sections/VisualRoadmap";
import Contact from "@/components/Contact";

export const metadata = pageMetadata("/");
export default function Home() {
  return (
    <StudioFrame home>
      <VideoCover />
      <section id="profil" className="wrap section about">
        <div>
          <h2>Tentang Kami</h2>
          <p>
            BOUW.WERK adalah studio arsitektur, desain interior, dan pembangunan
            yang berbasis di Bintaro. Kami membantu pemilik proyek merencanakan
            bangunan, menata ruang dalam, dan merancang lanskap sesuai kebutuhan
            pengguna.
          </p>
          <p>
            Untuk proyek yang masih dalam tahap gagasan, layanan{" "}
            <Link href="/project-development">Project Development</Link>{" "}
            menghubungkan pengembangan konsep dengan perencanaan finansial.
            Kebutuhan ruang, arah desain, dan anggaran dapat dibahas sejak awal.
          </p>
        </div>
        <Image
          src="/about-us/fasad-rumah.webp"
          width={1536}
          height={1024}
          alt="Fasad rumah putih dengan dua atap pelana, balkon, dan halaman depan."
          sizes="(max-width:700px) 90vw, 52vw"
        />
      </section>
      <Services />
      <ProjectGallery />
      <VisualRoadmap />
      <section id="faq" className="wrap section editorial">
        <h2>Pertanyaan yang Sering Diajukan.</h2>
        <Accordion items={faq} />
      </section>
      <Contact />
      {indexable && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              "@id": site.domain + "/#studio",
              name: site.name,
              url: site.domain,
              ...(site.phone ? { telephone: "+" + site.phone } : {}),
              description: site.description,
              serviceType: site.services,
              address: {
                "@type": "PostalAddress",
                addressLocality: "Bintaro",
                addressCountry: "ID",
              },
            }).replace(/</g, "\\u003c"),
          }}
        />
      )}
    </StudioFrame>
  );
}
