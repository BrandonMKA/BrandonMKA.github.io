import { useCallback, useEffect, useRef, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { contact } from "../data/siteData";
import ThemeToggle from "./ThemeToggle";
import ContactLink from "./ContactLink";
import WelcomeMark from "./WelcomeMark";

const navItems = [
  { to: "/", label: "Home", end: true },
  { to: "/projects", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/lab", label: "Lab" },
];

function NavigationLinks({ onNavigate }) {
  return <>
    {navItems.map(item => (
      <NavLink key={item.to} to={item.to} end={item.end}
        className={({ isActive }) => isActive ? "navLink active" : "navLink"}
        onClick={onNavigate}>{item.label}</NavLink>
    ))}
    <ContactLink onNavigate={onNavigate}>Contact</ContactLink>
    <NavLink to="/resume" className="navLink" onClick={onNavigate}>Résumé</NavLink>
  </>;
}

export default function Layout() {
  const dialog = useRef(null);
  const trigger = useRef(null);
  const location = useLocation();
  const [initialKey] = useState(location.key);
  const [welcome, setWelcome] = useState(() => {
    if (location.pathname !== "/" || location.hash) return false;
    try {
      return !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
        sessionStorage.getItem("portfolio-welcome-v3") !== "seen";
    } catch { return false; }
  });
  const finishWelcome = useCallback(() => {
    try { sessionStorage.setItem("portfolio-welcome-v3", "seen"); } catch { /* optional storage */ }
    setWelcome(false);
  }, []);
  const introActive = welcome && location.key === initialKey;
  useEffect(() => {
    if (welcome && location.key !== initialKey) finishWelcome();
  }, [welcome, location.key, initialKey, finishWelcome]);
  useEffect(() => { if (dialog.current?.open) dialog.current.close(); }, [location.key]);
  const closeMenu = () => dialog.current?.close();
  const focusContent = (event) => {
    const main = document.querySelector("main");
    if (!main) return;
    event.preventDefault();
    main.setAttribute("tabindex", "-1");
    main.focus();
    main.scrollIntoView({ block: "start" });
  };
  return <>
    <a className="skipLink" href="#main-content" onClick={focusContent}>Skip to content</a>
    <header className={`siteHeader refinedHeader${introActive ? " introHeader" : ""}`}>
      <nav className="navbar" aria-label="Primary navigation">
        <NavLink className="brand" to="/">
          <span className="brandName">Brandon Aulac <span aria-hidden="true">©</span></span>
          <span className="brandRole">Data · Software · Technology</span>
        </NavLink>
        <div className="navLinks desktopNavigation"><NavLink className="navLink" to="/projects">Work</NavLink><NavLink className="navLink" to="/about">About</NavLink><NavLink className="navLink" to="/lab">Lab</NavLink><ContactLink>Contact</ContactLink></div>
        <button ref={trigger} className="menuTrigger" type="button" aria-haspopup="dialog"
          aria-controls="mobile-navigation" onClick={() => dialog.current?.showModal()}>
          <span className="menuTriggerLabel">Menu</span><span className="menuGlyph" aria-hidden="true"><i /><i /></span>
        </button>
      </nav>
    </header>
    <dialog id="mobile-navigation" className="mobileNavigation refinedMenu" ref={dialog}
      aria-labelledby="mobile-navigation-title" onClose={() => trigger.current?.focus()}>
      <div className="mobileNavigationTop">
        <h2 id="mobile-navigation-title">Navigation</h2>
        <button type="button" className="menuClose" onClick={closeMenu}>Close <span aria-hidden="true">×</span></button>
      </div>
      <nav aria-label="Mobile navigation"><NavigationLinks onNavigate={closeMenu} /></nav>
      <div className="menuUtility"><ThemeToggle /><a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={contact.github} target="_blank" rel="noreferrer">GitHub ↗</a></div>
    </dialog>
    {introActive && <WelcomeMark onFinish={finishWelcome} />}
    <div id="main-content" className={`routeStage${introActive ? " introActive" : ""}`}><Outlet /></div>
    <footer id="homepage-contact" tabIndex={-1} className="editorialFooter" aria-labelledby="footer-title">
      <div className="editorialFooterInner">
        <p className="footerEyebrow">Have something in mind?</p>
        <div className="footerHeadline">
          <h2 id="footer-title">Let&apos;s build something together.</h2>
          <a href={`mailto:${contact.email}`} className="circleAction">Say hello <span aria-hidden="true">↗</span></a>
        </div>
        <a className="footerEmail" href={`mailto:${contact.email}`}>{contact.email}</a>
        <div className="footerLinks">
          <a href={contact.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href={contact.resume} target="_blank" rel="noreferrer">Résumé ↗</a>
        </div>
        <div className="footerSignature"><span>© Brandon Aulac</span><span>Connecticut, USA</span></div>
      </div>
    </footer>
  </>;
}
