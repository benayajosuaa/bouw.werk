"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { projects, type Category } from "@/data/projects";

const filters = ["Semua", "Eksterior", "Interior"] as const;
type Filter = Category | "Semua";
const select = (filter: Filter) =>
  projects.filter((p) => filter === "Semua" || p.category === filter);

export default function ProjectGallery() {
  const [filter, setFilter] = useState<Filter>("Semua");
  const grid = useRef<HTMLDivElement>(null);
  const nav = useRef<HTMLDivElement>(null);
  const transition = useRef<gsap.core.Timeline | null>(null);

  const outgoing = useRef<gsap.core.Timeline | null>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(Flip, ScrollTrigger);
    const bar = nav.current!;
    function underline() {
      const active = bar.querySelector<HTMLButtonElement>(
        '[aria-pressed="true"]',
      )!;
      bar.style.setProperty("--offset", active.offsetLeft + "px");
      bar.style.setProperty("--length", active.offsetWidth + "px");
    }
    underline();
    const observer = new ResizeObserver(underline);
    observer.observe(bar);
    return () => observer.disconnect();
  }, [filter]);
  useLayoutEffect(
    () => () => {
      outgoing.current?.kill();
      transition.current?.kill();
    },
    [],
  );

  function change(next: Filter) {
    outgoing.current?.progress(1);
    transition.current?.progress(1);
    if (
      next ===
      nav.current
        ?.querySelector('[aria-pressed="true"]')
        ?.getAttribute("data-filter")
    )
      return;
    const container = grid.current!;
    const before = Array.from(container.children) as HTMLElement[];
    const state = Flip.getState(before);
    const tl = gsap.timeline();
    outgoing.current = tl;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    tl.to(before, { opacity: 0.15, duration: reduced ? 0 : 0.18 }).call(() => {
      flushSync(() => setFilter(next));
      const after = Array.from(container.children);
      const reveal = gsap.timeline({
        onComplete: () => ScrollTrigger.refresh(),
      });
      transition.current = reveal;
      if (!reduced)
        reveal.add(
          Flip.from(state, {
            targets: after,
            duration: 0.45,
            ease: "power3.out",
          }),
        );
      reveal.fromTo(
        after,
        { opacity: reduced ? 1 : 0.15 },
        {
          opacity: 1,
          stagger: reduced ? 0 : 0.035,
          duration: reduced ? 0 : 0.4,
          clearProps: "opacity",
        },
        0,
      );
    });
  }

  return (
    <section id="portofolio" className="wrap section">
      <h2>Karya Pilihan.</h2>
      <p className="archive-intro">
        Jelajahi berbagai rancangan eksterior dan interior dari proyek hunian
        kami.
      </p>
      <div
        className="filters"
        ref={nav}
        role="group"
        aria-label="Kategori portofolio"
      >
        {filters.map((f) => (
          <button
            key={f}
            data-filter={f}
            aria-pressed={filter === f}
            onClick={() => change(f)}
          >
            {f} <small>({String(select(f).length).padStart(2, "0")})</small>
          </button>
        ))}
      </div>
      <div className="gallery" ref={grid}>
        {select(filter).map((p) => (
          <a
            href={p.file}
            className="work"
            data-work={p.id}
            data-filter={filter}
            key={p.id}
          >
            <span className="work-photo">
              <Image
                src={p.file}
                alt={p.alt}
                width={p.width}
                height={p.height}
                sizes="(max-width: 700px) calc(100vw - 40px), (max-width: 1200px) 42vw, 560px"
              />
            </span>
            <span className="work-meta label">
              {String(projects.indexOf(p) + 1).padStart(2, "0")} / {p.category}
            </span>
            <span className="work-title">
              <span>{p.title}</span>
              <ArrowUpRight />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
