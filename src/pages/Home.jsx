import { Link } from "react-router-dom";
import { experience, projects, skills } from "../data/siteData";
import { profile } from "../data/profile";
import Reveal from "../components/Reveal";
import JourneyTimeline from "../components/JourneyTimeline";
import MagneticLink from "../components/MagneticLink";
import FloatingPreview from "../components/FloatingPreview";
import ChapterScroll from "../components/ChapterScroll";
import HeroMotion from "../components/HeroMotion";
import { getProjectPresentation } from "../data/projectPresentation";

export default function Home() {
  const featured = projects.filter(project => project.featured);
  return (
    <main className="editorialHome">
      <ChapterScroll />
      <HeroMotion>
      <section className="portraitHero heroV3" aria-labelledby="hero-name">
        <div className="heroV3Inner">
          <div className="heroV3Identity">
            <p className="heroV3Kicker"><span aria-hidden="true" /> Independent portfolio · Connecticut</p>
            <h1 id="hero-name" className="heroV3Name"><span>Brandon</span><span>Aulac<span className="heroV3Dot">.</span></span></h1>
            <p className="heroV3Descriptor">Data &amp; technology professional.<br />Curious by nature, practical by design.</p>
            <Link className="heroV3Work" to="/projects">Explore my work <span aria-hidden="true">↗</span></Link>
          </div>
          <figure className="heroV3Portrait">
            <img src="/images/headshot.png" alt="Brandon Aulac" fetchPriority="high" />
            <figcaption><span>BA / 01</span><span>Personal portfolio</span></figcaption>
          </figure>
        </div>
        <div className="heroV3Bottom">
          <span>{profile.currentRole} · {profile.currentCompany}</span>
          <a href="#introduction">Discover more <span aria-hidden="true">↓</span></a>
        </div>
      </section>
      </HeroMotion>

      <div className="homeEditorialContainer">
        <section id="introduction" className="editorialSection homeIntro">
          <p className="editorialIndex">01 / Introduction</p>
          <Reveal className="homeIntroMain">
            <h2>I enjoy solving problems where technology and data meet.</h2>
            <div className="homeIntroDetails">
              <p>I&apos;m Brandon, a Computer Science and Engineering graduate and {profile.currentRole} at {profile.currentCompany}. I enjoy making complex workflows simpler and building tools that are useful in the real world.</p>
              <MagneticLink to="/about" className="circleAction introCircle">Get to know me <span aria-hidden="true">↗</span></MagneticLink>
            </div>
          </Reveal>
        </section>

        <section className="editorialSection homeSelected" aria-labelledby="selected-work">
          <div className="sectionTopline"><p className="editorialIndex">02 / Selected work</p><span>Software · Cloud · Data</span></div>
          <Reveal><h2 id="selected-work" className="editorialHeading">Things I&apos;ve built.</h2></Reveal>
          <div className="editorialWorkList">
            {featured.map((project, index) => (
              <article className="editorialWorkItem" key={project.slug}>
                <Link className="editorialWorkLink" to={`/projects/${project.slug}`}>
                  <span className="workIndex">{String(index + 1).padStart(2, "0")}</span>
                  <div className="workText"><h3>{project.title.trim()}</h3><p>{project.type} <span aria-hidden="true">·</span> {project.category}</p></div>
                  <div className={`workThumbnail workThumbnail--${project.slug}`}><img src={project.image} alt="" loading="lazy" /></div>
                  <span className="workArrow" aria-hidden="true">↗</span>
                  <FloatingPreview src={getProjectPresentation(project).cover} />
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
            <div className="impactFeature"><span>Selected achievement / 01</span><strong>40<span>%</span></strong><p>Improvement to an enterprise PowerShell automation workflow.</p><Link to="/experience">Explore my experience ↗</Link></div>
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

        <section id="outside-work" className="editorialSection homePersonal">
          <p className="editorialIndex">05 / Outside work</p>
          <Reveal><h2 className="editorialHeading">More than technology.</h2><p>Formula 1, fitness, travel, reading, volleyball and volunteering are some of the things I enjoy outside of work.</p></Reveal>
        </section>
      </div>
    </main>
  );
}
