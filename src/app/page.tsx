import { ArrowDown, ArrowUp, ArrowUpRight, Menu } from "lucide-react";
import { site, indexable } from "@/config/site";
import { works, services, faq, links } from "@/data/studio";
import { Photo, Consult, Accordion } from "@/components/Editorial";
import Featured from "@/components/Featured";
import StudioControls from "@/components/StudioControls";

import VideoCover from "@/components/sections/VideoCover";
import ProjectGallery from "@/components/sections/ProjectGallery";

export default function Home() {
  return (
    <>
      <a href="#utama" className="skip">
        Lewati navigasi
      </a>
      <header className="over-cover">
        <div className="wrap nav">
          <a className="wordmark" href="#atas">
            {site.name}
          </a>
          <nav aria-label="Navigasi utama">
            {links.slice(0, 3).map(([name, id]) => (
              <a key={id} href={"#" + id}>
                {name}
              </a>
            ))}
          </nav>
          <a className="nav-contact" href="#kontak">
            Kontak <ArrowUpRight size={16} />
          </a>
          <button className="menu" data-menu aria-label="Buka navigasi">
            Menu <Menu size={18} />
          </button>
        </div>
      </header>
      <main id="utama">
        <VideoCover />
        <section id="studio" className="wrap hero">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="label studio-label">
                <i /> ARCHITECTURE &amp; INTERIOR STUDIO
              </div>
              <h1>
                <span>
                  <b>Jasa Arsitek dan</b>
                </span>
                <span>
                  <b>Desain Interior.</b>
                </span>
              </h1>
              <div className="locale">
                <span /> {site.areas.join(" — ")}
              </div>
              <p>
                Kami membantu Anda merancang hunian dengan memperhatikan
                kebutuhan ruang, kondisi bangunan, dan cara Anda menjalani
                aktivitas sehari-hari.
              </p>
              <div className="actions">
                <Consult className="solid">Diskusikan Proyek</Consult>
                <a className="text-link" href="#portofolio">
                  Lihat Portofolio <ArrowDown size={16} />
                </a>
              </div>
            </div>
            <figure className="hero-figure">
              <div className="print">
                <Photo item={works[0]} />
              </div>
              <figcaption>
                <span>FIG. 01</span>
                <span>{works[0].title}</span>
              </figcaption>
            </figure>
          </div>
          <div className="hero-foot label">
            <span>JASA ARSITEKTUR &amp; DESAIN INTERIOR</span>
            <a href="#profil">
              SCROLL TO EXPLORE <ArrowDown size={14} />
            </a>
          </div>
        </section>
        <section id="profil" className="wrap section editorial">
          <div>
            <h2>Setiap rumah berawal dari cara penghuninya menjalani hari.</h2>
            <div className="columns">
              <p>
                Kami menyediakan jasa arsitektur dan desain interior untuk
                hunian di Jakarta Selatan dan Bintaro. Setiap rancangan dimulai
                dengan memahami kebutuhan ruang, kondisi bangunan, serta
                preferensi penghuninya.
              </p>
              <p>
                Mulai dari penataan ruang hingga pemilihan material, kami
                membantu menyusun desain yang sesuai dengan fungsi dan karakter
                hunian.
              </p>
            </div>
          </div>
        </section>
        <Featured />
        <ProjectGallery />
        <section id="layanan" className="wrap section editorial ruled">
          <div>
            <h2>Layanan Kami.</h2>
          </div>
          <Accordion items={services} service />
        </section>
        <section className="area">
          <div className="wrap section">
            <h2>
              Jasa Arsitek dan Desain Interior
              <br /> di Jakarta Selatan dan Bintaro.
            </h2>
            <div className="area-grid">
              <p>
                Kami melayani kebutuhan desain arsitektur dan interior untuk
                hunian di Jakarta Selatan dan Bintaro. Anda dapat mendiskusikan
                kondisi lahan, kebutuhan ruang, referensi desain, serta rencana
                anggaran melalui WhatsApp.
              </p>
              {site.areas.map((a, i) => (
                <div key={a}>
                  <h3>
                    <small className="label">0{i + 1} / </small>
                    {a}
                  </h3>
                  <p>
                    {i
                      ? "Perencanaan arsitektur dan penataan interior untuk hunian di kawasan Bintaro."
                      : "Jasa desain arsitektur dan interior untuk kebutuhan hunian di wilayah Jakarta Selatan."}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="faq" className="wrap section editorial">
          <h2>Pertanyaan yang Sering Diajukan.</h2>
          <Accordion items={faq} />
        </section>
        <section id="kontak" className="contact">
          <div className="wrap section">
            <h2>
              Mari Bicarakan
              <br />
              Rencana Anda.
            </h2>
            <p>
              Ceritakan lokasi, kebutuhan ruang, dan gambaran hunian yang ingin
              Anda wujudkan.
            </p>
            <Consult className="outline">Konsultasi via WhatsApp</Consult>
          </div>
        </section>
      </main>
      <footer className="wrap">
        <div className="foot-grid">
          <div>
            <a href="#atas" className="wordmark">
              {site.name}
            </a>
            <p>
              Architecture &amp; Interior
              <br />
              {site.areas.join(" — ")}
            </p>
          </div>
          <nav aria-label="Navigasi footer">
            {[
              ["Profil", "profil"],
              ["Portofolio", "portofolio"],
              ...links.slice(2),
              ["Kontak", "kontak"],
            ].map(([n, id]) => (
              <a key={id} href={"#" + id}>
                {n}
              </a>
            ))}
          </nav>
          <a className="text-link" href="#atas">
            Kembali ke atas <ArrowUp size={16} />
          </a>
        </div>
        {site.demo && (
          <div className="credit label">
            Website demo by <a href="https://www.kamar320.com">Kamar320</a>.
          </div>
        )}
      </footer>
      {indexable && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: site.name,
              url: site.domain,
              telephone: "+" + site.phone,
              areaServed: site.areas,
              description: site.description,
            }).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <StudioControls />
    </>
  );
}
