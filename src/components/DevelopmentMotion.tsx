"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function DevelopmentMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: { trigger: element, start: "top 92%", once: true },
          },
        );
      });
      return () => ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger instanceof HTMLElement && trigger.trigger.closest(".pd-page")) trigger.kill();
      });
    });
    return () => media.revert();
  }, []);
  return null;
}
