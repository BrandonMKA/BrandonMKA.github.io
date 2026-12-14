import { useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { flushSync } from "react-dom";

// Routes are rendered against a retained location until the curtain covers them.
// The actual router remains responsible for history, links and URL handling.
export default function RouteCurtain({ children }) {
  const location = useLocation();
  const [display, setDisplay] = useState(location);
  const curtain = useRef(null);
  const current = useRef(display);
  const active = useRef(null);
  useLayoutEffect(() => {
    const node = curtain.current;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cancelled = false;
    let timer;
    const stop = () => {
      active.current?.cancel();
      active.current = null;
      node.style.visibility = "hidden";
      node.style.transform = "";
    };
    const commit = () => {
      current.current = location;
      flushSync(() => setDisplay(location));
      if (location.hash) {
        let id = location.hash.slice(1);
        try { id = decodeURIComponent(id); } catch { /* malformed hash */ }
        document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
      const main = document.querySelector("main");
      if (main) {
        main.setAttribute("tabindex", "-1");
        main.focus({ preventScroll: true });
      }
    };
    if (location.key === current.current.key) return;
    if (location.pathname === current.current.pathname || preference.matches || !node.animate) {
      stop();
      current.current = location;
      setDisplay(location);
      return;
    }
    const finish = () => {
      if (cancelled) return;
      if (current.current.key !== location.key) commit();
      stop();
    };
    const onPreference = () => { if (preference.matches) finish(); };
    preference.addEventListener("change", onPreference);
    // Start at the current curtain position when an in-flight navigation is superseded.
    const start = node.style.visibility === "visible" ? getComputedStyle(node).transform : "translateY(110%)";
    active.current?.cancel();
    node.style.visibility = "visible";
    node.style.transform = start;
    const run = async () => {
      try {
        const cover = node.animate([{ transform: start }, { transform: "translateY(0)" }], {
          duration: 420, easing: "cubic-bezier(.65,0,.35,1)", fill: "forwards"
        });
        active.current = cover;
        await cover.finished;
        if (cancelled) return;
        node.style.transform = "translateY(0)";
        cover.cancel();
        commit();
        // Give the destination a paint opportunity behind the fully opaque curtain.
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        if (cancelled) return;
        const reveal = node.animate([{ transform: "translateY(0)" }, { transform: "translateY(-110%)" }], {
          duration: 640, easing: "cubic-bezier(.65,0,.25,1)", fill: "forwards"
        });
        active.current = reveal;
        await reveal.finished;
        if (!cancelled) stop();
      } catch {
        if (!cancelled) finish();
      }
    };
    timer = window.setTimeout(finish, 1800);
    void run();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      preference.removeEventListener("change", onPreference);
      // Preserve the current painted position for rapid navigation.
      if (active.current) {
        node.style.transform = getComputedStyle(node).transform;
        active.current.cancel();
        active.current = null;
      }
    };
  }, [location]);
  return <>{children(display)}<div ref={curtain} className="navigationCurtain" aria-hidden="true"><span className="navigationCurtainMark">BA<span>.</span></span></div></>;
}
