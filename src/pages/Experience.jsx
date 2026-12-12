import { Link } from "react-router-dom";
import { contact, experience, skills } from "../data/siteData";
import { profile } from "../data/profile";
import Reveal from "../components/Reveal";

const history = [{
  role: profile.currentRole, company: profile.currentCompany, dates: profile.currentDates,
  summary: profile.currentSummary, highlights: profile.currentHighlights, skills: profile.currentSkills
}, ...experience];

export default function Experience() {
  return (
    <main className="editorialPage">
      <header className="editorialPageHeader">
        <p className="editorialIndex">Experience / 01</p>
        <h1>Learning by doing.</h1>
        <p>My professional journey across enterprise data, automation, software and technical support.</p>
        <a className="primaryButton" href={contact.resume} target="_blank" rel="noreferrer">View résumé ↗</a>
      </header>
      <section className="editorialSection experienceHistory" aria-label="Professional experience">
        {history.map((item,index) => (
          <article className="careerEditorialRow" key={item.role}>
            <div className="careerEditorialMeta"><span>{String(index+1).padStart(2,"0")}</span><p>{item.dates}</p>{index===0 && <span className="currentRoleLabel">Current role</span>}</div>
            <Reveal>
              <h2>{item.role}</h2><p className="careerCompany">{item.company}</p>
              <p>{item.summary}</p>
              <ul>{item.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul>
              {item.achievement && <p className="careerAchievement">{item.achievement}</p>}
              <div className="tagList">{item.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
            </Reveal>
          </article>
        ))}
      </section>
      <section className="editorialSection">
        <p className="editorialIndex">02 / Technical capabilities</p>
        <h2 className="editorialHeading">A practical toolkit.</h2>
        <div className="capabilityList">{skills.map(group => <article key={group.title}><h3>{group.title}</h3><p>{group.values.join(" · ")}</p></article>)}</div>
      </section>
      <div className="editorialPageActions"><Link className="primaryButton" to="/projects">See my projects ↗</Link><Link className="secondaryButton" to="/contact">Get in touch ↗</Link></div>
    </main>
  );
}
