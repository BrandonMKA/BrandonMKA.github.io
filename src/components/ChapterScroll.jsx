import { useEffect } from "react";

// One visual-only scroll clock. No wheel listeners or scroll position writes.
export default function ChapterScroll() {
  useEffect(() => {
    const root = document.querySelector(".cinematicHome");
    if (!root) return;
    const media = window.matchMedia("(prefers-reduced-motion: no-preference) and (min-width: 768px)");
    const elements = [...root.querySelectorAll(".storySection .editorialHeading, .showcaseMedia")];
    let frame = 0;
    const clear = () => elements.forEach(el => el.style.removeProperty("--scene-progress"));
    const update = () => {
      frame = 0;
      if (!media.matches || document.querySelector(".navigationCurtain[data-active], .welcomeSequence")) { clear(); return; }
      const h = window.innerHeight;
      const values = elements.map(el => {
        const top = el.getBoundingClientRect().top;
        const t = Math.max(0, Math.min(1, (h - top) / (h * .75)));
        return t * t * (3 - 2 * t);
      });
      elements.forEach((el, i) => el.style.setProperty("--scene-progress", values[i].toFixed(3)));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    media.addEventListener("change", schedule);
    window.addEventListener("portfolio:stop-scroll", clear);
    schedule();
    return () => {
      cancelAnimationFrame(frame); clear();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      media.removeEventListener("change", schedule);
      window.removeEventListener("portfolio:stop-scroll", clear);
    };
  }, []);
  return null;
}
