import { Link } from "react-router-dom";
import { profile } from "../data/profile";
import { contact, skills } from "../data/siteData";
import Reveal from "../components/Reveal";
import CareerHistory from "../components/CareerHistory";

export default function About() {
  return (
    <main className="editorialPage">
      <header className="editorialPageHeader">
        <p className="editorialIndex">About / 01</p>
        <h1>Curiosity is where it starts.</h1>
        <p>I enjoy understanding how things work, improving them, and building something useful from what I learn.</p>
      </header>
      <section className="aboutEditorialPortrait" aria-labelledby="about-intro">
        <figure><img src="/images/headshot.png" alt="Brandon Aulac" /><figcaption>{profile.location}</figcaption></figure>
        <Reveal className="aboutEditorialCopy">
          <h2 id="about-intro">A little about me.</h2>
          <p>I&apos;m Brandon, a Computer Science and Engineering graduate working across data, software and technology.</p>
          <p>I currently work at {profile.currentCompany}. {profile.currentSummary}</p>
          <p>{profile.direction}</p>
          <a className="secondaryButton" href="#experience">My professional experience ↓</a>
        </Reveal>
      </section>
      <section id="experience" className="editorialSection">
        <p className="editorialIndex">02 / Professional experience</p>
        <h2 className="editorialHeading">Learning by doing.</h2>
        <CareerHistory />
        <h2 className="educationHeading">Education</h2>
        <div className="educationEditorial">
          {profile.education.map(item => <article key={item.institution}><h3>{item.institution}</h3><p>{item.detail}</p></article>)}
        </div>
      </section>
      <section className="editorialSection"><p className="editorialIndex">03 / Capabilities</p><h2 className="editorialHeading">A practical toolkit.</h2><div className="capabilityList">{skills.map(group=><article key={group.title}><h3>{group.title}</h3><p>{group.values.join(" · ")}</p></article>)}</div></section>
      <section className="editorialSection">
        <p className="editorialIndex">04 / Beyond work</p>
        <h2 className="editorialHeading">A life outside the screen.</h2>
        <p className="editorialLead">Technology is a big part of my life, but it is not the whole story.</p>
        <div className="interestEditorialList">{profile.interests.map((interest,index) => <div key={interest}><span>{String(index+1).padStart(2,"0")}</span><h3>{interest}</h3></div>)}</div>
      </section>
      <div className="editorialPageActions"><Link className="primaryButton" to="/projects">Explore my work ↗</Link><a className="secondaryButton" href={contact.resume} target="_blank" rel="noreferrer">View résumé ↗</a></div>
    </main>
  );
}
