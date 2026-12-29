"use client";

import { useEffect } from "react";

/** Avisa a cada bloque `data-vivo` la primera vez que se ve, para que se anime una sola vez. */
export default function Alive() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    const seen = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;
          (target as HTMLElement).dataset.visto = "";
          seen.unobserve(target);
        }),
      { rootMargin: "0px 0px -18% 0px" },
    );
    document.querySelectorAll("[data-vivo]").forEach((block) => seen.observe(block));
    root.dataset.anima = "";
    return () => {
      seen.disconnect();
      delete root.dataset.anima;
    };
  }, []);

  return null;
}
