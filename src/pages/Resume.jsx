import { contact } from "../data/siteData";
import { Link } from "react-router-dom";
export default function Resume() {
  return <main className="editorialPage">
    <header className="editorialPageHeader"><p className="editorialIndex">Résumé / 01</p><h1>Experience at a glance.</h1><p>My professional experience, education and technical skills in a downloadable PDF.</p></header>
    <div className="editorialPageActions"><a className="primaryButton" href={contact.resume} target="_blank" rel="noreferrer">Open PDF ↗</a><a className="secondaryButton" href={contact.resume} download>Download PDF ↓</a><Link className="secondaryButton" to="/experience">Explore experience ↗</Link></div>
    <object className="resumeDocument" data={contact.resume} type="application/pdf" aria-label="Brandon Aulac résumé PDF"><p>PDF preview unavailable. <a href={contact.resume}>Open the résumé directly.</a></p></object>
  </main>;
}
