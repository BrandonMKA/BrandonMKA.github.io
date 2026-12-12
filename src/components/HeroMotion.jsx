import { useEffect, useRef, useState } from "react";

export default function HeroMotion({ children }) {
  const ref=useRef(null);
  const [paused,setPaused]=useState(false);
  useEffect(()=>{
    const root=ref.current;
    if(!root) return;
    const media=window.matchMedia("(prefers-reduced-motion: no-preference) and (min-width: 900px)");
    let frame=0;
    const update=()=>{
      frame=0;
      const rect=root.getBoundingClientRect();
      const y=media.matches&&!paused?Math.min(42,Math.max(0,-rect.top*.09)):0;
      root.style.setProperty("--portrait-shift",`${y}px`);
    };
    const schedule=()=>{if(!frame) frame=requestAnimationFrame(update);};
    schedule();
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule);
    media.addEventListener("change",schedule);
    return ()=>{cancelAnimationFrame(frame);window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);media.removeEventListener("change",schedule);root.style.removeProperty("--portrait-shift");};
  },[paused]);
  return <div ref={ref} className="heroMotion" data-paused={paused?"true":"false"}>
    {children}
    <div className="nameMarqueeBand">
      <div className="nameMarqueeWindow" aria-hidden="true"><div className="nameMarqueeTrack">{[0,1].map(group=><span className="nameMarqueeGroup" key={group}>Brandon Aulac <b>—</b> Brandon Aulac <b>—</b> </span>)}</div></div>
      <button type="button" className="marqueeToggle" onClick={()=>setPaused(p=>!p)} aria-pressed={paused}>{paused?"Resume motion":"Pause motion"}</button>
    </div>
  </div>;
}
