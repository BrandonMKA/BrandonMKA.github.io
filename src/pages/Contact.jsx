import { contact } from "../data/siteData";
import { profile } from "../data/profile";
const methods = [
  { label: "Email", detail: contact.email, href: `mailto:${contact.email}` },
  { label: "LinkedIn", detail: "Professional profile", href: contact.linkedin },
  { label: "GitHub", detail: "Projects and source code", href: contact.github },
  { label: "Résumé", detail: "View PDF", href: contact.resume }
];
export default function Contact() {
  return (
    <main className="editorialPage contactEditorial">
      <header className="editorialPageHeader">
        <p className="editorialIndex">Contact / 01</p>
        <h1>Good things start with a conversation.</h1>
        <p>I&apos;m always interested in connecting with people who enjoy technology, solving problems and learning something new.</p>
      </header>
      <section className="contactEditorialGrid" aria-label="Contact methods">
        <div className="contactPortrait">
          <img src="/images/headshot.png" alt="Brandon Aulac" />
          <h2>{profile.name}</h2><p>{profile.descriptor}</p><p>{profile.location}</p>
        </div>
        <div className="contactEditorialLinks">
          {methods.map(item => <a key={item.label} href={item.href} target={item.label==="Email"?undefined:"_blank"} rel={item.label==="Email"?undefined:"noreferrer"}><div><h2>{item.label}</h2><p>{item.detail}</p></div><span aria-hidden="true">↗</span></a>)}
        </div>
      </section>
    </main>
  );
}
