import { useEffect, useRef } from "react";

export default function FloatingPreview({ src, className="" }) {
  const ref = useRef(null);
  useEffect(() => {
    const preview=ref.current;
    const parent=preview?.parentElement;
    if(!parent) return;
    const media=window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (min-width: 1000px)");
    let frame=0, x=0, y=0;
    const hide=()=>{preview.removeAttribute("data-visible");cancelAnimationFrame(frame);frame=0;};
    const paint=()=>{
      frame=0;
      if(!media.matches) return hide();
      const rect=parent.getBoundingClientRect();
      const w=preview.offsetWidth, h=preview.offsetHeight;
      const left=Math.max(12,Math.min(window.innerWidth-w-12,x+22));
      const top=Math.max(12,Math.min(window.innerHeight-h-12,y-h/2));
      preview.style.setProperty("--preview-x",`${left-rect.left}px`);
      preview.style.setProperty("--preview-y",`${top-rect.top}px`);
      preview.setAttribute("data-visible","");
    };
    const move=(event)=>{
      if(event.pointerType!=="mouse"||!media.matches) return hide();
      x=event.clientX;y=event.clientY;
      if(!frame) frame=requestAnimationFrame(paint);
    };
    parent.addEventListener("pointermove",move);
    parent.addEventListener("pointerleave",hide);
    parent.addEventListener("pointercancel",hide);
    parent.addEventListener("focusout",hide);
    window.addEventListener("scroll",hide,{passive:true});
    window.addEventListener("resize",hide);
    media.addEventListener("change",hide);
    return ()=>{
      hide();
      parent.removeEventListener("pointermove",move);
      parent.removeEventListener("pointerleave",hide);
      parent.removeEventListener("pointercancel",hide);
      parent.removeEventListener("focusout",hide);
      window.removeEventListener("scroll",hide);
      window.removeEventListener("resize",hide);
      media.removeEventListener("change",hide);
    };
  },[]);
  return <span ref={ref} className={`floatingPreview ${className}`} aria-hidden="true"><img src={src} alt="" loading="lazy" /></span>;
}
