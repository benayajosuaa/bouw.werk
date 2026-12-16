"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { X, ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import { links } from "@/data/studio";
import { site } from "@/config/site";
import Image from "next/image";
import { projects, type Project } from "@/data/projects";

type Panel =
  | { kind: "demo" | "menu" }
  | { kind: "work"; index: number; items: Project[] }
  | { kind: "message"; message: string };
const storageKey = "bouw-werk-demo-seen";
export default function StudioControls() {
  const dialog = useRef<HTMLDialogElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const scroll = useRef<Lenis | null>(null);
  const touch = useRef<number | null>(null);
  const [panel, setPanel] = useState<Panel | null>(null);
  const [ready, setReady] = useState(false);
  const opened = panel !== null;
  function changeWork(step: number) {
    setPanel((p) =>
      p?.kind === "work"
        ? {
            ...p,
            index: (p.index + step + p.items.length) % p.items.length,
          }
        : p,
    );
  }
  function close() {
    if (panel?.kind === "demo") {
      try {
        sessionStorage.setItem(storageKey, "1");
      } catch {}
      setReady(true);
    }
    setPanel(null);
  }

  useEffect(() => {
    let seen = false;
    try {
      seen = !!sessionStorage.getItem(storageKey);
    } catch {}
    const frame = requestAnimationFrame(() => {
      if (site.demo && !seen) setPanel({ kind: "demo" });
      else setReady(true);
    });
    const header = document.querySelector("header")!;
    const cover = document.getElementById("atas")!;
    const anchors = [...header.querySelectorAll<HTMLAnchorElement>("nav a")];
    const regions = anchors.map((a) => document.querySelector(a.hash)!);
    const update = () => {
      header.classList.toggle(
        "over-cover",
        cover.getBoundingClientRect().bottom > header.offsetHeight + 1,
      );
      const active = regions.findLastIndex(
        (r) => r.getBoundingClientRect().top < innerHeight * 0.45,
      );
      anchors.forEach((a, i) => {
        if (i === active) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    };
    function click(e: MouseEvent) {
      const el = (e.target as Element).closest<HTMLElement>(
        "[data-menu],[data-work],[data-message]",
      );
      if (!el) return;
      previousFocus.current = el;
      if (el.hasAttribute("data-menu")) setPanel({ kind: "menu" });
      else if (el.dataset.work !== undefined) {
        e.preventDefault();
        const items = projects.filter(
          (p) =>
            el.dataset.filter === "Semua" || p.category === el.dataset.filter,
        );
        const index = items.findIndex((p) => p.id === el.dataset.work);
        if (index >= 0) setPanel({ kind: "work", index, items });
      } else if (el.dataset.message)
        setPanel({ kind: "message", message: el.dataset.message });
    }
    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, { passive: true });
    document.addEventListener("click", click);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update);
      document.removeEventListener("click", click);
    };
  }, []);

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
      const tl = gsap.timeline({
        defaults: { ease: "power3.out", duration: 0.8 },
      });
      tl.from(".hero h1 b", { yPercent: 105, stagger: 0.1 })
        .from(".print", { clipPath: "inset(0 0 100% 0)" }, 0)
        .from(".print img", { scale: 1.05, duration: 1.1 }, 0)
        .from(
          ".hero-copy > :not(h1),.hero-figure figcaption",
          { opacity: 0, y: 8, stagger: 0.065 },
          0.12,
        )
        .from(".hero-foot", { scaleX: 0, transformOrigin: "left" }, 0.1);
      gsap.utils
        .toArray<HTMLElement>(
          ".section > h2,.editorial > div,.scenes figcaption",
        )
        .forEach((el) => {
          gsap.from(el, {
            y: 14,
            opacity: 0.65,
            duration: 0.75,
            scrollTrigger: { trigger: el, start: "top 96%", once: true },
          });
        });
      gsap.to(".print img", {
        yPercent: 1.5,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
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

  const work = panel?.kind === "work" ? panel.items[panel.index] : null;
  return (
    <dialog
      ref={dialog}
      className={
        "panel " +
        (panel?.kind === "work"
          ? "viewer"
          : panel?.kind === "menu"
            ? "navigation"
            : panel?.kind || "")
      }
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
        if (work && e.key === "ArrowLeft") changeWork(-1);
        if (work && e.key === "ArrowRight") changeWork(1);
      }}
      onTouchStart={(e) => {
        touch.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (work && touch.current !== null) {
          const dx = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(dx) > 55) changeWork(dx < 0 ? 1 : -1);
        }
        touch.current = null;
      }}
    >
      <div className="panel-head">
        <span className="label">
          {panel?.kind === "demo"
            ? "KAMAR320 / WEBSITE DEMO"
            : panel?.kind === "message"
              ? "WHATSAPP / PRATINJAU"
              : panel?.kind === "work"
                ? site.name + " / PORTOFOLIO"
                : site.name}
        </span>
        <button className="close" aria-label="Tutup" onClick={close}>
          {panel?.kind === "work" && "Tutup"}
          <X size={20} />
        </button>
      </div>
      {panel?.kind === "demo" && (
        <div className="notice">
          <h2 id="panel-title">Informasi Website</h2>
          <p>
            Website ini merupakan demo milik Kamar320 yang dibuat khusus untuk
            keperluan presentasi kepada calon pelanggan dan pihak tertentu.
            Website ini tidak ditujukan untuk penggunaan komersial atau
            penyebarluasan tanpa izin.
          </p>
          <button className="solid" onClick={close}>
            Lanjutkan Melihat Website <ArrowUpRight size={17} />
          </button>
        </div>
      )}
      {panel?.kind === "message" && (
        <div className="notice">
          <h2 id="panel-title">Pratinjau pesan</h2>
          <p>
            Nomor WhatsApp studio belum dikonfigurasi. Pesan ini hanya
            ditampilkan sebagai contoh.
          </p>
          <blockquote>{panel.message}</blockquote>
          <button className="solid" onClick={close}>
            Kembali ke website <ArrowRight size={17} />
          </button>
        </div>
      )}
      {panel?.kind === "menu" && (
        <nav className="mobile-links" aria-label="Navigasi seluler">
          <h2 id="panel-title" className="label">
            Navigasi
          </h2>
          {[...links, ["Kontak", "kontak"]].map(([n, id]) => (
            <a
              key={id}
              href={"#" + id}
              onClick={(e) => {
                e.preventDefault();
                close();
                requestAnimationFrame(() => {
                  location.hash = id;
                  document.getElementById(id)?.scrollIntoView();
                });
              }}
            >
              {n}
              <ArrowUpRight />
            </a>
          ))}
        </nav>
      )}
      {work && panel?.kind === "work" && (
        <div className="lightbox">
          <Image
            src={work.file}
            width={work.width}
            height={work.height}
            alt={work.alt}
            sizes="(max-width: 700px) 90vw, 80vw"
          />
          <div aria-live="polite">
            <span className="label">{work.category}</span>
            <h2 id="panel-title">{work.title}</h2>
            <p>{work.text}</p>
            <div className="controls">
              <button
                onClick={() => changeWork(-1)}
                aria-label="Karya sebelumnya"
              >
                <ArrowLeft />
              </button>
              <span className="label">
                {panel.index + 1} / {panel.items.length}
              </span>
              <button
                onClick={() => changeWork(1)}
                aria-label="Karya berikutnya"
              >
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
