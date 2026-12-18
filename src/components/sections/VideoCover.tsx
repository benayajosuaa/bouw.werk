"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, Pause, Play } from "lucide-react";
import { site } from "@/config/site";

export default function VideoCover() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const toggle = useRef<() => void>(() => {});
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const section = root.current!;
    const film = video.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    let manual: boolean | undefined;
    let visible = section.getBoundingClientRect().bottom > 0;
    let ready = false;
    let attempt = 0;
    const media = gsap.matchMedia();
    gsap.registerPlugin(ScrollTrigger);

    function sync() {
      const token = ++attempt;
      if (
        !ready ||
        !visible ||
        document.hidden ||
        !(manual ?? (!motion.matches && !connection?.saveData))
      ) {
        film.pause();
        return;
      }
      if (!film.hasAttribute("src")) film.src = film.dataset.source!;
      film.play().catch(() => {
        if (token === attempt) manual = false;
      });
    }
    toggle.current = () => {
      manual = film.paused;
      sync();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { rootMargin: "-65px 0px 0px 0px" },
    );
    observer.observe(section);
    function start() {
      if (ready) return;
      ready = true;
      sync();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
        intro
          .from(film, { scale: 1.035, duration: 1.2 })
          .from("header .nav", { opacity: 0, duration: 0.7 }, 0.2)
          .from(".cover-copy .label", { opacity: 0, y: 8 }, 0.4)
          .from(
            ".cover-title b",
            { yPercent: 105, stagger: 0.08, duration: 0.9 },
            0.55,
          )
          .from(".cover-location", { opacity: 0, y: 8 }, 0.85)
          .from(".cover-actions", { opacity: 0 }, 1);
        const finish = () => intro.progress(1);
        if (window.scrollY > 0) finish();
        window.addEventListener("scroll", finish, {
          once: true,
          passive: true,
        });
        return () => window.removeEventListener("scroll", finish);
      });
      media.add(
        "(min-width: 701px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap
            .timeline({
              scrollTrigger: {
                trigger: section,
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            })
            .fromTo(
              ".cover-film",
              { scale: 1.045 },
              { scale: 1, yPercent: 12, ease: "none" },
              0,
            )
            .to(".cover-content", { opacity: 0, y: -35, ease: "none" }, 0);
        },
      );
    }
    if (document.documentElement.dataset.studioReady) start();
    window.addEventListener("studio-ready", start);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      ++attempt;
      observer.disconnect();
      film.pause();
      media.revert();
      window.removeEventListener("studio-ready", start);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, []);

  return (
    <section id="atas" ref={root} className="cover" aria-label="BOUW.WERK">
      <div className="cover-film">
        <video
          ref={video}
          data-source="/cover/jasa.mp4"
          poster="/cover/studio.webp"
          loop
          muted
          playsInline
          preload="none"
          aria-hidden="true"
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      </div>
      <div className="cover-content wrap">
        <div className="cover-copy">
          <div className="label">Architecture &amp; Interior Studio</div>
          <h1 className="cover-title">
            <span>
              <b>Arsitektur</b>
            </span>
            <span>
              <b>&amp; Interior.</b>
            </span>
          </h1>
          <div className="cover-location">{site.areas.join(" — ")}</div>
        </div>
        <div className="cover-actions label">
          <button
            aria-label={playing ? "Jeda video" : "Putar video"}
            onClick={() => toggle.current()}
          >
            {playing ? <Pause size={16} /> : <Play size={16} />}
          </button>
          <a href="#profil">
            Jelajahi <ArrowDown size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
