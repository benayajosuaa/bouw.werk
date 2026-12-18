import { ArrowUp, ArrowUpRight, Menu } from "lucide-react";
import { site } from "@/config/site";
import { links } from "@/data/studio";
import StudioControls from "./StudioControls";

export default function StudioFrame({
  home = false,
  children,
}: {
  home?: boolean;
  children: React.ReactNode;
}) {
  const base = home ? "" : "/";
  return (
    <>
      <StudioControls home={home} />
      <a href="#utama" className="skip">
        Lewati navigasi
      </a>
      <header className={home ? "over-cover" : undefined}>
        <div className="wrap nav">
          <a className="wordmark" href={base + "#atas"}>
            {site.name}
          </a>
          <nav aria-label="Navigasi utama">
            {links.slice(0, 3).map(([name, id]) => (
              <a key={id} href={base + "#" + id}>
                {name}
              </a>
            ))}
          </nav>
          <a className="nav-contact" href={base + "#kontak"}>
            Kontak <ArrowUpRight size={16} />
          </a>
          <button className="menu" data-menu aria-label="Buka navigasi">
            Menu <Menu size={18} />
          </button>
        </div>
      </header>
      <main id="utama">{children}</main>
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
              ["Portofolio", "proyek"],
              ...links.slice(2),
              ["Kontak", "kontak"],
            ].map(([n, id]) => (
              <a key={id} href={base + "#" + id}>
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
    </>
  );
}
