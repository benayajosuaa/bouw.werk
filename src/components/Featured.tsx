"use client";
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { scenes } from "@/data/studio";
import { Photo } from "./Editorial";

export default function Featured() {
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [current, setCurrent] = useState(0);
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add(
      "(min-width: 960px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)",
      () => {
        const panel = root.current!;
        panel.classList.add("pinned");
        const st = ScrollTrigger.create({
          trigger: panel,
          start: "top 64px",
          end: () => "+=" + window.innerHeight * 1.65,
          pin: true,
          invalidateOnRefresh: true,
          onUpdate: (self) =>
            setCurrent(Math.min(2, Math.floor(self.progress * 3))),
        });
        trigger.current = st;
        return () => {
          panel.classList.remove("pinned");
          trigger.current = null;
        };
      },
    );
    return () => media.revert();
  }, []);
  function move(delta: number) {
    const st = trigger.current;
    if (st)
      window.scrollTo(
        0,
        st.start + ((current + delta + 0.5) / 3) * (st.end - st.start),
      );
  }
  return (
    <section id="proyek">
      <div className="featured" ref={root}>
        <div className="wrap feature-grid">
          <div className="feature-copy">
            <h2>
              Satu Hunian,
              <br />
              Tiga Perspektif.
            </h2>
            <div className="scene-info">
              <span className="label">0{current + 1} / 03</span>
              <div className="progress">
                <i style={{ transform: "scaleX(" + (current + 1) / 3 + ")" }} />
              </div>
              <div key={current} className="scene-text">
                <h3>{scenes[current].title}</h3>
                <p>{scenes[current].text}</p>
              </div>
              <div className="controls">
                <button
                  aria-label="Perspektif sebelumnya"
                  disabled={!current}
                  onClick={() => move(-1)}
                >
                  <ArrowLeft />
                </button>
                <button
                  aria-label="Perspektif berikutnya"
                  disabled={current === 2}
                  onClick={() => move(1)}
                >
                  <ArrowRight />
                </button>
              </div>
            </div>
          </div>
          <div className="scenes">
            {scenes.map((s, i) => (
              <figure className={i <= current ? "shown" : ""} key={s.file}>
                <Photo item={s} />
                <figcaption>
                  <span className="label">0{i + 1} / 03</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
