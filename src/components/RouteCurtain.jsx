import { useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { flushSync } from "react-dom";
import { projects } from "../data/siteData";

const labels = { "/": "Home", "/projects": "Work", "/about": "About", "/experience": "Experience", "/contact": "Contact", "/resume": "Résumé", "/lab": "Lab" };
const clamp = n => Math.min(1, Math.max(0, n));
const smooth = n => { const t = clamp(n); return t*t*t*(t*(t*6-15)+10); };
const COVER = 390;
const TOTAL = 880;

function destinationLabel(path) {
  return labels[path] ?? projects.find(p => path === `/projects/${p.slug}`)?.title.trim() ?? "Page";
}

// The curtain and both pages use a single frame clock. Route swap occurs
// only when the SVG is completely opaque, including on small viewports.
export default function RouteCurtain({ children }) {
  const location = useLocation();
  const [display, setDisplay] = useState(location);
  const current = useRef(location);
  const layer = useRef(null);
  const shape = useRef(null);
  const title = useRef(null);
  const frameId = useRef(0);
  const position = useRef(0);
  const scrollPositions = useRef(new Map());
  useLayoutEffect(() => {
    const old = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    return () => { window.history.scrollRestoration = old; };
  }, []);
  useLayoutEffect(() => {
    const node = layer.current;
    const path = shape.current;
    const label = title.current;
    const labelGroup = label.parentElement;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cancelled = false;
    let timer = 0;
    let swapped = false;
    const stage = () => document.getElementById("main-content");
    const clearStage = () => {
      const content = stage();
      if (content) {
        content.style.removeProperty("--route-offset");
        content.removeAttribute("data-route-moving");
      }
    };
    const paintStage = offset => {
      const content = stage();
      if (!content) return;
      content.setAttribute("data-route-moving", "");
      content.style.setProperty("--route-offset", `${offset}px`);
    };
    const paint = p => {
      // p=0: below screen; p=1: full cover; p=2: above screen.
      position.current = p;
      const top = p <= 1 ? 1100 - p * 1220 : -120 - (p - 1) * 1460;
      const bottom = top + 1440;
      const bend = Math.sin(Math.PI * (p % 1)) * 165;
      const upper = p <= 1 ? top - bend : top;
      const lower = p >= 1 ? bottom + bend : bottom;
      path.setAttribute("d", `M0 ${top} Q500 ${upper} 1000 ${top} L1000 ${bottom} Q500 ${lower} 0 ${bottom} Z`);
    };
    const reset = () => {
      cancelAnimationFrame(frameId.current);
      node.style.visibility = "hidden";
      node.removeAttribute("data-active");
      labelGroup.style.opacity = "0";
      clearStage();
      position.current = 0;
    };
    const commit = () => {
      const previous = current.current;
      if (previous.key === location.key) return;
      scrollPositions.current.set(previous.key, window.scrollY);
      current.current = location;
      flushSync(() => setDisplay(location));
      if (location.hash) {
        let id = location.hash.slice(1);
        try { id = decodeURIComponent(id); } catch { /* malformed hash */ }
        document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
      } else {
        window.scrollTo({ top: scrollPositions.current.get(location.key) ?? 0, behavior: "instant" });
      }
      const target = location.hash ? document.getElementById(location.hash.slice(1)) : null;
      const main = target || document.querySelector("main");
      if (main) { main.setAttribute("tabindex", "-1"); main.focus({preventScroll:true}); }
    };
    const anchor = () => {
      if (!location.hash) return;
      let id = location.hash.slice(1);
      try { id = decodeURIComponent(id); } catch { /* malformed hash */ }
      document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
    };
    if (location.key === current.current.key) { reset(); if(location.hash) { const id=requestAnimationFrame(anchor); return ()=>cancelAnimationFrame(id); } return; }
    if (location.pathname === current.current.pathname) {
      reset();
      current.current = location;
      setDisplay(location);
      const id=requestAnimationFrame(anchor);
      return ()=>cancelAnimationFrame(id);
    }
    if (preference.matches) {
      window.dispatchEvent(new Event("portfolio:stop-scroll"));
      reset();
      // Avoid flushSync inside a React layout effect.
      queueMicrotask(() => { if (!cancelled) commit(); });
      return () => { cancelled = true; };
    }
    const finish = () => {
      if (cancelled) return;
      if (!swapped) { swapped = true; commit(); }
      reset();
    };
    const onPreference = () => { if (preference.matches) finish(); };
    preference.addEventListener("change", onPreference);
    // Close native top-layer menu before the curtain rises.
    document.getElementById("mobile-navigation")?.close();
    label.textContent = destinationLabel(location.pathname);
    labelGroup.style.opacity = "0";
    const start = node.style.visibility === "visible" ? position.current : 0;
    window.dispatchEvent(new Event("portfolio:stop-scroll"));
    node.setAttribute("data-active", "");
    node.style.visibility = "visible";
    paint(start);
    const began = performance.now();
    let revealedAt = null;
    function tick(now) {
      if (cancelled) return;
      const elapsed = now - began;
      if (!swapped) {
        const progress = smooth(elapsed/COVER);
        paint(start + (1-start)*progress);
        paintStage(-12*progress);
        labelGroup.style.opacity = String(smooth((elapsed-90)/200));
        labelGroup.style.transform = `translateY(${18*(1-smooth((elapsed-90)/240))}px)`;
        if (elapsed >= COVER) {
          paint(1);
          swapped = true;
          commit();
          paintStage(24);
          revealedAt = now;
        }
      } else {
        const t = clamp((now-revealedAt)/(TOTAL-COVER));
        // No separate arrival animation, pause, or independent easing reset.
        const progress = smooth(t);
        paint(1+progress);
        paintStage(24*(1-smooth(t*1.18)));
        labelGroup.style.opacity = String(1-smooth(t/.42));
        labelGroup.style.transform = `translateY(${-20*smooth(t/.65)}px)`;
        if (t >= 1) { reset(); return; }
      }
      frameId.current = requestAnimationFrame(tick);
    }
    frameId.current = requestAnimationFrame(tick);
    timer = window.setTimeout(finish, TOTAL+700);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frameId.current);
      window.clearTimeout(timer);
      preference.removeEventListener("change",onPreference);
      // Keep the current curtain geometry on interruption; the next route takes over.
      clearStage();
    };
  }, [location]);
  return <>{children(display)}<div ref={layer} className="navigationCurtain" aria-hidden="true"><svg viewBox="0 0 1000 1000" preserveAspectRatio="none"><path ref={shape} /></svg><span className="navigationCurtainTitle"><i/><span ref={title}/></span></div></>;
}
