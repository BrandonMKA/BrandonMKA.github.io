import { useEffect, useRef, useState } from "react";

const chapters = [
  ["hero-name","Home"],["introduction","Introduction"],["selected-work","Selected work"],
  ["experience-heading","Experience"],["capabilities-heading","Capabilities"],["outside-work","Outside work"],["homepage-contact","Contact"]
];
const ease = t => t<.5 ? 4*t*t*t : 1-Math.pow(-2*t+2,3)/2;

export default function ChapterScroll() {
  const [enabled,setEnabled] = useState(true);
  const [active,setActive] = useState(0);
  const [supported,setSupported] = useState(false);
  const api=useRef(null);
  useEffect(()=>{
    const media=window.matchMedia("(min-width: 900px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame=0, measureFrame=0, accumulated=0, direction=0, lastWheel=-Infinity, cooldown=0, expected=null;
    const root=document.querySelector(".editorialHome");
    if(!root)return;
    const header=()=>document.querySelector(".siteHeader")?.offsetHeight??88;
    const max=()=>Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
    const points=()=>chapters.map(([id])=>{
      const el=document.getElementById(id);
      const section=el?.closest("section, footer")??el;
      return section?{top:Math.min(max(),Math.max(0,section.getBoundingClientRect().top+window.scrollY-header())),bottom:section.getBoundingClientRect().bottom+window.scrollY}:null;
    });
    const blocked=()=>document.querySelector("dialog[open], .welcomeSequence, .navigationCurtain[data-active]");
    const cancel=()=>{cancelAnimationFrame(frame);frame=0;expected=null;accumulated=0;direction=0;cooldown=0;};
    const measure=()=>{
      measureFrame=0;
      const list=points(), y=window.scrollY;
      let index=0;
      list.forEach((p,i)=>{if(p&&p.top<=y+Math.min(120,window.innerHeight*.16))index=i;});
      setActive(index);
    };
    const scheduleMeasure=()=>{if(!measureFrame)measureFrame=requestAnimationFrame(measure);};
    const go=target=>{
      cancel();
      const from=window.scrollY, to=Math.min(max(),Math.max(0,target));
      if(Math.abs(to-from)<2)return;
      if(!media.matches || !enabled){window.scrollTo({top:to,behavior:"instant"});return;}
      const start=performance.now();
      const duration=Math.min(1050,Math.max(720,Math.abs(to-from)*.65));
      const tick=now=>{
        if(blocked()||!media.matches){cancel();return;}
        const t=Math.min(1,(now-start)/duration);
        expected=Math.round(from+(to-from)*ease(t));
        window.scrollTo({top:expected,behavior:"instant"});
        if(t<1)frame=requestAnimationFrame(tick);
        else{frame=0;expected=null;cooldown=performance.now()+220;}
      };
      frame=requestAnimationFrame(tick);
    };
    const onWheel=e=>{
      if(!enabled||!media.matches||blocked()||!e.cancelable||e.defaultPrevented||e.ctrlKey||e.shiftKey||!e.deltaY||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
      const el=e.target instanceof Element?e.target:null;
      if(el?.closest("input,textarea,select,[contenteditable],object,iframe,[data-native-scroll]"))return;
      for(let n=el;n&&n!==document.body;n=n.parentElement){
        if(/(auto|scroll|overlay)/.test(getComputedStyle(n).overflowY)&&n.scrollHeight>n.clientHeight+1)return;
      }
      const now=performance.now(), dir=Math.sign(e.deltaY), delta=Math.abs(e.deltaY)*(e.deltaMode===1?16:e.deltaMode===2?window.innerHeight:1);
      const gap=now-lastWheel;
      lastWheel=now;
      if(frame||now<cooldown){e.preventDefault();return;}
      const list=points().filter(Boolean), y=window.scrollY;
      const viewport=window.innerHeight-header();
      // Long chapters retain ordinary reading scroll; only their edges snap.
      const next=list.find(p=>p.top>y+12);
      const previous=[...list].reverse().find(p=>p.top<y-12);
      const here=[...list].reverse().find(p=>p.top<=y+12);
      let destination=null;
      if(dir>0&&next&&(!here||here.bottom<=y+window.innerHeight+48||next.top-y<=viewport*.85))destination=next.top;
      if(dir<0&&previous){
        const nearStart=here&&Math.abs(y-here.top)<48;
        if(nearStart){
          // Enter long preceding chapters at their end instead of skipping text.
          destination=Math.max(previous.top, Math.min(y-12,previous.bottom-window.innerHeight));
        }else if(y-previous.top<=viewport*.85)destination=previous.top;
      }
      if(destination===null){accumulated=0;direction=0;return;}
      e.preventDefault();
      if(dir!==direction||gap>160)accumulated=0;
      direction=dir;accumulated+=delta;
      if(accumulated>=36)go(destination);
    };
    const onScroll=()=>{if(frame&&expected!==null&&Math.abs(window.scrollY-expected)>3)cancel();scheduleMeasure();};
    const onKey=e=>{if(["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," ","Tab","Escape"].includes(e.key))cancel();};
    const sync=()=>{cancel();setSupported(media.matches);root.toggleAttribute("data-chapter-scroll",enabled&&media.matches);};
    api.current={go:index=>{const p=points()[index];if(p)go(p.top);}};
    sync();measure();
    // Capture before the generic wheel interpolator; it also skips chapter mode.
    window.addEventListener("wheel",onWheel,{passive:false,capture:true});
    window.addEventListener("scroll",onScroll,{passive:true});
    window.addEventListener("resize",scheduleMeasure);
    window.addEventListener("keydown",onKey);
    window.addEventListener("pointerdown",cancel,{passive:true});
    window.addEventListener("touchstart",cancel,{passive:true});
    window.addEventListener("portfolio:stop-scroll",cancel);
    media.addEventListener("change",sync);
    return ()=>{
      cancel();cancelAnimationFrame(measureFrame);api.current=null;root.removeAttribute("data-chapter-scroll");
      window.removeEventListener("wheel",onWheel,true);window.removeEventListener("scroll",onScroll);
      window.removeEventListener("resize",scheduleMeasure);window.removeEventListener("keydown",onKey);
      window.removeEventListener("pointerdown",cancel);window.removeEventListener("touchstart",cancel);
      window.removeEventListener("portfolio:stop-scroll",cancel);media.removeEventListener("change",sync);
    };
  },[enabled]);
  if(!supported)return null;
  return <nav className="chapterRail" aria-label="Homepage chapters" data-native-scroll="">
    <button type="button" className="chapterMode" aria-pressed={enabled} onClick={()=>setEnabled(v=>!v)} title="Toggle guided scrolling">{enabled?"Guided":"Free"}</button>
    {chapters.map(([id,label],i)=><button type="button" key={id} aria-label={label} aria-current={active===i?"location":undefined} title={label} onClick={()=>api.current?.go(i)}><span aria-hidden="true"/></button>)}
  </nav>;
}
