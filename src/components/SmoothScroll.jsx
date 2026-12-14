import { useEffect } from "react";

// Native document scrolling with gentle wheel interpolation; trackpad gestures,
// touch, keyboard, nested scroll areas and browser scrollbars remain native.
export default function SmoothScroll() {
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)");
    let frame = 0, target = 0, position = 0, last = 0, expected = null;
    const limit = y => Math.max(0, Math.min(y, document.documentElement.scrollHeight - window.innerHeight));
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0; expected = null; last = 0;
    };
    const blocked = () => document.querySelector("dialog[open], .welcomeSequence, .navigationCurtain[data-active], .editorialHome[data-chapter-scroll]");
    const tick = now => {
      if (!media.matches || blocked()) { stop(); return; }
      const dt = last ? Math.min(40, now-last) : 16.7;
      last = now;
      target = limit(target);
      position += (target-position)*(1-Math.exp(-dt/85));
      const done = Math.abs(target-position)<.65;
      if (done) position = target;
      expected = Math.round(position);
      window.scrollTo({top:position,behavior:"instant"});
      if (done) { frame=0; last=0; }
      else frame=requestAnimationFrame(tick);
    };
    const wheel = event => {
      if (!media.matches || blocked() || event.defaultPrevented || !event.cancelable || event.ctrlKey || event.shiftKey ||
          Math.abs(event.deltaX)>Math.abs(event.deltaY) || !event.deltaY) { stop(); return; }
      const el = event.target instanceof Element ? event.target : null;
      if (el?.closest("input, textarea, select, [contenteditable], object, iframe, [data-native-scroll]")) { stop(); return; }
      for (let n=el; n && n!==document.body; n=n.parentElement) {
        const style=getComputedStyle(n);
        if (/(auto|scroll|overlay)/.test(style.overflowY) && n.scrollHeight>n.clientHeight+1) { stop(); return; }
      }
      // Small pixel-mode deltas typically come from precision trackpads.
      // Leave these gestures untouched, including their native momentum.
      if (event.deltaMode===0 && (Math.abs(event.deltaY)<40 || !Number.isInteger(event.deltaY))) { stop(); return; }
      const delta=event.deltaY*(event.deltaMode===1?16:event.deltaMode===2?window.innerHeight:1);
      event.preventDefault();
      if (!frame) { position=window.scrollY; target=position; last=0; }
      target=limit(target+delta*.92);
      if (!frame) frame=requestAnimationFrame(tick);
    };
    const onScroll = () => {
      if (frame && expected!==null && Math.abs(window.scrollY-expected)>2) stop();
    };
    const onKey = event => {
      if (["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," ","Tab"].includes(event.key)) stop();
    };
    window.addEventListener("wheel",wheel,{passive:false});
    window.addEventListener("scroll",onScroll,{passive:true});
    window.addEventListener("keydown",onKey);
    window.addEventListener("pointerdown",stop,{passive:true});
    window.addEventListener("touchstart",stop,{passive:true});
    window.addEventListener("portfolio:stop-scroll",stop);
    media.addEventListener("change",stop);
    return () => {
      stop();
      window.removeEventListener("wheel",wheel);
      window.removeEventListener("scroll",onScroll);
      window.removeEventListener("keydown",onKey);
      window.removeEventListener("pointerdown",stop);
      window.removeEventListener("touchstart",stop);
      window.removeEventListener("portfolio:stop-scroll",stop);
      media.removeEventListener("change",stop);
    };
  }, []);
  return null;
}
