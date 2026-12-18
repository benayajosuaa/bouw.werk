"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { preloader as settings } from "@/config/preloader";

// On a full document load, cover the page before hydration. If the app bundle
// never starts, the native dialog releases focus and scrolling on its own.
const bootstrap = `(() => {
  const dialog = document.getElementById("studio-preloader");
  if (!dialog || !dialog.showModal) return;
  try {
    if (${settings.oncePerTab && !settings.forceReplay} &&
        sessionStorage.getItem(${JSON.stringify(settings.storageKey)})) return;
  } catch {}
  dialog.showModal();
  const deadline = performance.now() + ${settings.maxMs};
  dialog.dataset.deadline = String(deadline);
  setTimeout(() => {
    if (dialog.isConnected && dialog.open) dialog.close();
  }, ${settings.maxMs});
})();`;

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const root = useRef<HTMLDialogElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  const number = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const dialog = root.current!;
    let seen = false;
    try {
      seen = !!sessionStorage.getItem(settings.storageKey);
    } catch {}
    if (
      (seen && settings.oncePerTab && !settings.forceReplay) ||
      !dialog.showModal
    ) {
      onComplete();
      return;
    }

    let finished = false;
    const abort = new AbortController();
    const remaining =
      Number(dialog.dataset.deadline || performance.now() + settings.maxMs) -
      performance.now();
    function finish() {
      if (finished) return;
      finished = true;
      try {
        sessionStorage.setItem(settings.storageKey, "1");
      } catch {}
      dialog.close();
      onComplete();
    }
    if (remaining <= 0) {
      finish();
      return;
    }
    if (!dialog.open) dialog.showModal();

    const timeout = window.setTimeout(finish, remaining);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const intro = gsap.timeline();
    if (!reduced) {
      intro
        .fromTo(
          word.current,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: settings.entranceSeconds,
            ease: "power4.out",
          },
        )
        .fromTo(
          track.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.35 },
          0.12,
        );
    }
    const progress = { value: 0 };
    let target = 0;
    let tween: gsap.core.Tween | undefined;
    function draw() {
      const value = Math.floor(progress.value);
      number.current!.textContent = String(value).padStart(3, "0") + "%";
      fill.current!.style.transform = `scaleX(${value / 100})`;
      track.current!.setAttribute("aria-valuenow", String(value));
    }
    function completeAnimation() {
      if (target !== 100 || finished) return;
      if (reduced) {
        finish();
        return;
      }
      const exitAt =
        Math.max(intro.duration(), intro.time()) + settings.holdSeconds;
      intro
        .to(
          word.current,
          {
            yPercent: -105,
            duration: settings.exitSeconds,
            ease: "power3.inOut",
          },
          exitAt,
        )
        .to(
          [number.current, track.current],
          { opacity: 0, duration: settings.exitSeconds },
          exitAt,
        )
        .to(
          dialog,
          {
            yPercent: -100,
            duration: settings.curtainSeconds,
            ease: "power4.inOut",
            onComplete: finish,
          },
          exitAt + settings.exitSeconds * 0.6,
        );
      intro.play();
    }
    function advance(weight: number) {
      if (finished || abort.signal.aborted) return;
      target += weight;
      tween?.kill();
      tween = gsap.to(progress, {
        value: target,
        duration: reduced ? 0 : 0.48,
        ease: "power2.out",
        onUpdate: draw,
        onComplete: completeAnimation,
      });
    }
    draw();
    advance(20); // The page and its controls have hydrated.
    document.fonts.ready.then(() => advance(25));
    const film = document.querySelector<HTMLVideoElement>(".cover video");
    const poster = new Image();
    poster.src = film?.poster || "/cover/studio.webp";
    poster.decode().then(
      () => advance(40),
      () => advance(40),
    );

    let metadataSettled = false;
    function mediaReady() {
      if (metadataSettled) return;
      metadataSettled = true;
      advance(15);
    }
    const metadataTimer = window.setTimeout(
      mediaReady,
      settings.metadataBudgetMs,
    );
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    if (!film || reduced || connection?.saveData || film.readyState >= 1)
      mediaReady();
    else {
      film.addEventListener("loadedmetadata", mediaReady, {
        signal: abort.signal,
      });
      film.addEventListener("error", mediaReady, { signal: abort.signal });
      film.preload = "metadata";
      if (!film.hasAttribute("src")) film.src = film.dataset.source!;
    }
    return () => {
      abort.abort();
      clearTimeout(timeout);
      clearTimeout(metadataTimer);
      intro.revert();
      tween?.kill();
      dialog.close();
    };
  }, [onComplete]);

  return (
    <>
      <dialog
        id="studio-preloader"
        className="preloader"
        ref={root}
        suppressHydrationWarning
        aria-label="Memuat BOUW.WERK"
        data-nosnippet
        onCancel={(e) => e.preventDefault()}
      >
        <div className="preloader-composition">
          <div className="preloader-mask">
            <span ref={word}>BOUW.WERK</span>
          </div>
          <div
            className="preloader-track"
            ref={track}
            style={{ height: settings.barPixels }}
            role="progressbar"
            aria-label="Memuat beranda"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={0}
          >
            <span ref={fill} />
          </div>
          <div className="preloader-number" aria-hidden="true" ref={number}>
            000%
          </div>
        </div>
      </dialog>
      <script dangerouslySetInnerHTML={{ __html: bootstrap }} />
    </>
  );
}
