import { useState } from "react";
function firstVisit() {
  try {
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    return sessionStorage.getItem("portfolio-welcome-v2")!=="seen";
  } catch { return false; }
}
export default function WelcomeMark() {
  const [visible,setVisible]=useState(firstVisit);
  function finish(){
    try{sessionStorage.setItem("portfolio-welcome-v2","seen");}catch{/* optional storage */}
    setVisible(false);
  }
  if(!visible) return null;
  return <div className="welcomeMark" aria-hidden="true" onAnimationEnd={event=>{if(event.target===event.currentTarget)finish();}}><span>Hello<span className="welcomeDot">.</span></span></div>;
}
