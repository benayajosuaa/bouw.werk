"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { X, ArrowUpRight } from "lucide-react";
import { links } from "@/data/studio";
import { site } from "@/config/site";

import Preloader from "./ui/Preloader";
import { preloader } from "@/config/preloader";

export default function StudioControls({ home }: { home: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const scroll = useRef<Lenis | null>(null);
  const [opened, setOpened] = useState(false);
  const [ready, setReady] = useState(!home || !preloader.enabled);
  const enter = useCallback(() => setReady(true), []);
  function close() {
    setOpened(false);
  }

  useEffect(() => {
    const header = document.querySelector("header")!;
    const cover = document.querySelector(".cover");
    const anchors = [...header.querySelectorAll<HTMLAnchorElement>("nav a")];
    const regions = anchors.map((a) =>
      home ? document.querySelector(a.hash) : null,
    );
    const update = () => {
      header.classList.toggle(
        "over-cover",
        !!cover &&
          cover.getBoundingClientRect().bottom > header.offsetHeight + 1,
      );
      let active = -1;
      let nearest = -Infinity;
      regions.forEach((r, i) => {
        const top = r?.getBoundingClientRect().top;
        if (top !== undefined && top < innerHeight * 0.45 && top > nearest) {
          nearest = top;
          active = i;
        }
      });
      anchors.forEach((a, i) => {
        if (i === active) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    };
    function click(e: MouseEvent) {
      const el = (e.target as Element).closest<HTMLElement>("[data-menu]");
      if (!el) return;
      previousFocus.current = el;
      setOpened(true);
    }
    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, { passive: true });
    document.addEventListener("click", click);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update);
      document.removeEventListener("click", click);
    };
  }, [home]);

  useEffect(() => {
    if (!opened) return;
    const el = dialog.current!;
    const prior =
      previousFocus.current || document.querySelector<HTMLElement>(".wordmark");
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    scroll.current?.stop();
    el.showModal();
    return () => {
      el.close();
      document.body.style.overflow = overflow;
      scroll.current?.start();
      prior?.focus({ preventScroll: true });
      previousFocus.current = null;
    };
  }, [opened]);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.dataset.studioReady = "true";
    window.dispatchEvent(new Event("studio-ready"));
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ anchors: true, duration: 0.85 });
      scroll.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (s: number) => lenis.raf(s * 1000);
      gsap.ticker.add(tick);
      gsap.utils
        .toArray<HTMLElement>(".section > h2,.editorial > div")
        .forEach((el) => {
          gsap.from(el, {
            y: 14,
            opacity: 0.65,
            duration: 0.75,
            scrollTrigger: { trigger: el, start: "top 96%", once: true },
          });
        });
      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
        scroll.current = null;
      };
    });
    const refresh = () => ScrollTrigger.refresh();
    document.addEventListener("toggle", refresh, true);
    return () => {
      delete document.documentElement.dataset.studioReady;
      mm.revert();
      document.removeEventListener("toggle", refresh, true);
    };
  }, [ready]);

  return (
    <>
      {!ready && <Preloader onComplete={enter} />}
      <dialog
        ref={dialog}
        className="panel navigation"
        aria-labelledby="panel-title"
        data-lenis-prevent
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onKeyDown={(e) => {
          if (e.key === "Tab") {
            const items =
              dialog.current!.querySelectorAll<HTMLElement>("button,a[href]");
            const first = items[0],
              last = items[items.length - 1];
            if (e.shiftKey && document.activeElement === first) {
              e.preventDefault();
              last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
              e.preventDefault();
              first.focus();
            }
          }
        }}
      >
        <div className="panel-head">
          <span className="label">{site.name}</span>
          <button className="close" aria-label="Tutup" onClick={close}>
            <X size={20} />
          </button>
        </div>
        <nav className="mobile-links" aria-label="Navigasi seluler">
          <h2 id="panel-title" className="label">
            Navigasi
          </h2>
          {[...links, ["Kontak", "kontak"]].map(([n, id]) => (
            <a key={id} href={(home ? "" : "/") + "#" + id} onClick={close}>
              {n}
              <ArrowUpRight />
            </a>
          ))}
        </nav>
      </dialog>
    </>
  );
}
