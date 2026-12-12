import { Link } from "react-router-dom";
import { contact, experience, projects, skills } from "../data/siteData";
import { profile } from "../data/profile";
import Reveal from "../components/Reveal";
import JourneyTimeline from "../components/JourneyTimeline";

export default function Home() {
  const featured = projects.filter(project => project.featured);
  return (
    <main className="editorialHome">
      <section className="portraitHero" aria-labelledby="hero-name">
        <div className="portraitHeroTop">
          <span>Independent portfolio / 01</span>
          <span>Connecticut, USA</span>
        </div>
        <div className="portraitHeroBody">
          <div className="portraitHeroIntro">
            <span className="heroArrow" aria-hidden="true">↘</span>
            <p>Data, software<br />&amp; technology.</p>
            <Link className="heroWorkLink" to="/projects">Explore my work <span aria-hidden="true">↗</span></Link>
          </div>
          <figure className="heroPhotograph">
            <img src="/images/headshot.png" alt="Brandon Aulac" fetchPriority="high" />
          </figure>
          <div className="portraitHeroAside">
            <p>Building practical solutions.<br />Always learning what comes next.</p>
            <a href={contact.resume} target="_blank" rel="noreferrer">Résumé <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <h1 id="hero-name" className="heroName">Brandon Aulac<span aria-hidden="true">.</span></h1>
        <div className="portraitHeroBottom"><span>Personal portfolio</span><a href="#introduction">Scroll to explore <span aria-hidden="true">↓</span></a></div>
      </section>

      <div className="homeEditorialContainer">
        <section id="introduction" className="editorialSection homeIntro">
          <p className="editorialIndex">01 / Introduction</p>
          <Reveal className="homeIntroMain">
            <h2>I enjoy solving problems where technology and data meet.</h2>
            <div className="homeIntroDetails">
              <p>I&apos;m Brandon, a Computer Science and Engineering graduate and {profile.currentRole} at {profile.currentCompany}. I enjoy making complex workflows simpler and building tools that are useful in the real world.</p>
              <Link to="/about" className="circleAction introCircle">Get to know me <span aria-hidden="true">↗</span></Link>
            </div>
          </Reveal>
        </section>

        <section className="editorialSection homeSelected" aria-labelledby="selected-work">
          <p className="editorialIndex">02 / Selected work</p>
          <Reveal><h2 id="selected-work" className="editorialHeading">Things I&apos;ve built.</h2></Reveal>
          <div className="editorialWorkList">
            {featured.map((project, index) => (
              <article className="editorialWorkItem" key={project.slug}>
                <Link className="editorialWorkLink" to={`/projects/${project.slug}`}>
                  <span className="workIndex">{String(index + 1).padStart(2, "0")}</span>
                  <div className="workText"><h3>{project.title.trim()}</h3><p>{project.type}</p></div>
                  <div className="workThumbnail"><img src={project.image} alt="" loading="lazy" /></div>
                  <span className="workArrow" aria-hidden="true">↗</span>
                </Link>
              </article>
            ))}
          </div>
          <div className="editorialSectionEnd"><Link className="secondaryButton" to="/projects">All projects <span aria-hidden="true">↗</span></Link></div>
        </section>

        <section className="editorialSection homeExperience" aria-labelledby="experience-heading">
          <p className="editorialIndex">03 / Experience</p>
          <Reveal><h2 id="experience-heading" className="editorialHeading">Work that shaped me.</h2></Reveal>
          <div className="experienceEditorialGrid">
            <div className="impactFeature"><span>Selected achievement</span><strong>40%</strong><p>Improvement to an enterprise PowerShell automation workflow.</p></div>
            <div className="experienceEditorialList">
              <article className="experienceEditorialItem"><p>{profile.currentDates}</p><h3>{profile.currentRole}</h3><span>{profile.currentCompany}</span><p>{profile.currentSummary}</p></article>
              {experience.map(item => (
                <article key={item.role} className="experienceEditorialItem">
                  <p>{item.dates}</p><h3>{item.role}</h3><span>{item.company}</span><p>{item.summary}</p>
                </article>
              ))}
            </div>
          </div>
          <details className="journeyDetails"><summary>Explore my journey</summary><JourneyTimeline /></details>
          <div className="editorialSectionEnd"><Link className="secondaryButton" to="/experience">Full experience ↗</Link></div>
        </section>

        <section className="editorialSection homeCapabilities" aria-labelledby="capabilities-heading">
          <p className="editorialIndex">04 / Capabilities</p>
          <Reveal><h2 id="capabilities-heading" className="editorialHeading">Tools for the job.</h2></Reveal>
          <div className="capabilityList">
            {skills.map(group => <article key={group.title}><h3>{group.title}</h3><p>{group.values.join(" · ")}</p></article>)}
          </div>
        </section>

        <section className="editorialSection homePersonal">
          <p className="editorialIndex">05 / Outside work</p>
          <Reveal><h2 className="editorialHeading">More than technology.</h2><p>Formula 1, fitness, travel, reading, volleyball and volunteering are some of the things I enjoy outside of work.</p></Reveal>
        </section>
      </div>
    </main>
  );
}
