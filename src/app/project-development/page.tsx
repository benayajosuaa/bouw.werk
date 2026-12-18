import Image from "next/image";
import StudioFrame from "@/components/StudioFrame";
import Contact from "@/components/Contact";
import { pageMetadata } from "@/config/metadata";
import { developmentCover, publishedSections } from "@/data/development";

export const metadata = pageMetadata("/project-development");
export default function ProjectDevelopment() {
  return (
    <StudioFrame>
      <div id="atas" className="wrap pd-page">
        <h1>Project Development</h1>
        <figure>
          <Image
            src={developmentCover.src}
            alt={developmentCover.alt}
            width={developmentCover.width}
            height={developmentCover.height}
            sizes="(max-width: 1800px) 90vw, 1600px"
            preload
          />
          <figcaption>{developmentCover.caption}</figcaption>
        </figure>
        <div className="pd-intro">
          <div>
            <h2>Dari gagasan ke rencana</h2>
            <a className="text-link" href="#kontak-pd">
              Hubungi saya
            </a>
          </div>
          <p>
            Sebelum menentukan bentuk bangunan, ada beberapa pertanyaan yang
            perlu dijawab. Siapa yang akan menggunakan kawasan ini? Apa yang
            memungkinkan di lokasi tersebut? Bagaimana konsep dan tahapan
            pengembangannya dapat disesuaikan dengan rencana finansial?
          </p>
        </div>
        {publishedSections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            <p>{s.text}</p>
          </section>
        ))}
        <div className="pd-end">
          <p>
            Mulai diskusi dengan menceritakan lahan, pengguna yang dituju, dan
            gagasan awal Anda.
          </p>
          <a className="text-link" href="#kontak-pd">
            Hubungi saya
          </a>
        </div>
      </div>
      <Contact development />
    </StudioFrame>
  );
}
