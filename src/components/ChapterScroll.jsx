import { useEffect } from "react";

// Native scrolling remains in control; visual motion follows the actual viewport.
export default function ChapterScroll() {
  useEffect(() => {
    const root = document.querySelector(".editorialHome");
    if (!root) return;
    const media = window.matchMedia("(prefers-reduced-motion: no-preference) and (min-width: 768px)");
    const sections = [...root.querySelectorAll(".homeEditorialContainer > section")];
    let frame = 0;
    const clear = () => sections.forEach(section => section.style.removeProperty("--chapter-shift"));
    const update = () => {
      frame = 0;
      if (!media.matches || document.querySelector(".navigationCurtain[data-active], .welcomeSequence")) {
        clear();
        return;
      }
      const height = window.innerHeight;
      // Read all geometry before writing styles to avoid layout thrashing.
      const shifts = sections.map(section => {
        const top = section.getBoundingClientRect().top;
        const progress = Math.max(0, Math.min(1, (height - top) / (height * .65)));
        const eased = progress * progress * (3 - 2 * progress);
        return 32 * (1 - eased);
      });
      sections.forEach((section, i) => section.style.setProperty("--chapter-shift", shifts[i].toFixed(2) + "px"));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    media.addEventListener("change", schedule);
    window.addEventListener("portfolio:stop-scroll", clear);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      clear();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      media.removeEventListener("change", schedule);
      window.removeEventListener("portfolio:stop-scroll", clear);
    };
  }, []);
  return null;
}
