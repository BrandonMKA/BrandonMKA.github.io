import { useEffect, useRef } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { contact } from "../data/siteData";
import ThemeToggle from "./ThemeToggle";
import MagneticLink from "./MagneticLink";
import WelcomeMark from "./WelcomeMark";

const navItems = [
  { to: "/", label: "Home", end: true },
  { to: "/projects", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/experience", label: "Experience" },
  { to: "/contact", label: "Contact" },
];

function NavigationLinks({ onNavigate }) {
  return <>
    {navItems.map(item => (
      <NavLink key={item.to} to={item.to} end={item.end}
        className={({ isActive }) => isActive ? "navLink active" : "navLink"}
        onClick={onNavigate}>{item.label}</NavLink>
    ))}
    <NavLink to="/resume" className="navLink" onClick={onNavigate}>Résumé</NavLink>
  </>;
}

export default function Layout() {
  const dialog = useRef(null);
  const trigger = useRef(null);
  const location = useLocation();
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
    <header className="siteHeader refinedHeader">
      <nav className="navbar" aria-label="Primary navigation">
        <NavLink className="brand" to="/">
          <span className="brandName">Brandon Aulac <span aria-hidden="true">©</span></span>
          <span className="brandRole">Data · Software · Technology</span>
        </NavLink>
        <div className="navLinks desktopNavigation"><NavLink className="navLink" to="/projects">Work</NavLink><NavLink className="navLink" to="/about">About</NavLink><NavLink className="navLink" to="/contact">Contact</NavLink></div>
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
    <WelcomeMark />
    <div id="main-content" className="routeStage"><div key={location.pathname} className="routeArrival" aria-hidden="true" /><Outlet /></div>
    <footer className="editorialFooter">
      <div className="editorialFooterInner">
        <p className="footerEyebrow">Get in touch</p>
        <div className="footerHeadline">
          <h2>Let&apos;s connect.</h2>
          <MagneticLink to="/contact" className="circleAction">Contact <span aria-hidden="true">↗</span></MagneticLink>
        </div>
        <div className="footerLinks">
          <a href={contact.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href={contact.resume} target="_blank" rel="noreferrer">Résumé ↗</a>
          <a href={`mailto:${contact.email}`}>Email ↗</a>
        </div>
        <div className="footerSignature"><span>© Brandon Aulac</span><span>Connecticut, USA</span></div>
      </div>
    </footer>
  </>;
}
