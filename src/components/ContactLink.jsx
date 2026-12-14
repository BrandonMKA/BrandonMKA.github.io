export default function ContactLink({children,onNavigate,className="navLink"}) {
  return <a href="#homepage-contact" className={className} onClick={event=>{
    if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    const footer=document.getElementById("homepage-contact");
    if(!footer)return;
    event.preventDefault();
    onNavigate?.();
    window.dispatchEvent(new Event("portfolio:stop-scroll"));
    requestAnimationFrame(()=>{
      footer.focus({preventScroll:true});
      footer.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth",block:"start"});
    });
  }}>{children}</a>;
}
