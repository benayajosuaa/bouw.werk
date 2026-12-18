"use client";

import { useState } from "react";
import Image from "next/image";
import { collections } from "@/data/projects";

const filters = ["Semua", ...collections.map(({ title }) => title)];

export default function ProjectGallery() {
  const [active, setActive] = useState("Semua");
  const visible = collections.filter(
    ({ title }) => active === "Semua" || title === active,
  );
  return (
    <section id="proyek" className="wrap section archive">
      <h2 id="portofolio">Karya Pilihan.</h2>
      <p className="archive-intro">
        Jelajahi karya arsitektur, desain interior, lanskap, dan pengembangan
        properti kami.
      </p>
      <div className="filters" role="group" aria-label="Filter kategori karya">
        {filters.map((title) => (
          <button
            type="button"
            key={title}
            aria-pressed={active === title}
            onClick={() => setActive(title)}
          >
            {title}
          </button>
        ))}
      </div>
      {visible.map(({ title, items }) => (
        <div key={title} className="collection">
          <h3>{title}</h3>
          <div className="prints">
            {items.map((item) => (
              <figure key={item.src}>
                <Image
                  src={item.src}
                  width={item.width}
                  height={item.height}
                  alt={item.alt}
                  sizes="(max-width:700px) 90vw, (min-width:1800px) 800px, 44vw"
                />
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
