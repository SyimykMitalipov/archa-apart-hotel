"use client";

import { useEffect } from "react";

export function LandingMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".home-page");
    if (!root) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 861px) and (pointer: fine)");
    const hero = root.querySelector<HTMLElement>(".hero");
    let frame = 0;
    let heroVisible = true;

    const paint = () => {
      frame = 0;
      const offset = hero && heroVisible && desktop.matches && !preference.matches && !document.hidden
        ? Math.max(0, Math.min(650, -hero.getBoundingClientRect().top))
        : 0;
      root.style.setProperty("--scene-back", `${offset * 0.13}px`);
      root.style.setProperty("--scene-front", `${offset * -0.085}px`);
    };
    const update = () => { if (!frame) frame = requestAnimationFrame(paint); };
    const heroObserver = new IntersectionObserver(([entry]) => {
      heroVisible = entry.isIntersecting;
      update();
    });
    if (hero) heroObserver.observe(hero);

    // Content is visible by default, including when JavaScript is unavailable.
    const revealObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.remove("reveal-pending");
          revealObserver.unobserve(entry.target);
        }
      }
    }, { rootMargin: "0px 0px -24px 0px", threshold: 0.05 });
    if (!preference.matches) {
      root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => {
        if (element.getBoundingClientRect().top > window.innerHeight) {
          element.classList.add("reveal-pending");
          revealObserver.observe(element);
        }
      });
    }
    const changePreference = () => {
      if (preference.matches) {
        root.querySelectorAll(".reveal-pending").forEach((element) => element.classList.remove("reveal-pending"));
      }
      update();
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    document.addEventListener("visibilitychange", update);
    preference.addEventListener("change", changePreference);
    desktop.addEventListener("change", update);
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      document.removeEventListener("visibilitychange", update);
      preference.removeEventListener("change", changePreference);
      desktop.removeEventListener("change", update);
      heroObserver.disconnect();
      revealObserver.disconnect();
      root.style.removeProperty("--scene-back");
      root.style.removeProperty("--scene-front");
      root.querySelectorAll(".reveal-pending").forEach((element) => element.classList.remove("reveal-pending"));
    };
  }, []);

  return null;
}
