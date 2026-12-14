import { Link } from "react-router-dom";
import { projects } from "../data/siteData";
import { profile } from "../data/profile";
import Reveal from "../components/Reveal";
import MagneticLink from "../components/MagneticLink";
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
            <h2>Making complex systems simpler.</h2>
            <div className="homeIntroDetails">
              <p>I&apos;m Brandon, a Computer Science and Engineering graduate and {profile.currentRole} at {profile.currentCompany}. My work brings together data quality, automation and software development to make information more useful and workflows more reliable.</p>
              <MagneticLink to="/about" className="circleAction introCircle">Get to know me <span aria-hidden="true">↗</span></MagneticLink>
            </div>
          </Reveal>
        </section>

        <section className="editorialSection homeSelected" aria-labelledby="selected-work">
          <div className="sectionTopline"><p className="editorialIndex">02 / Selected work</p><span>Software · Cloud · Data</span></div>
          <Reveal><h2 id="selected-work" className="editorialHeading">Things I&apos;ve built.</h2></Reveal>
          <div className="featuredShowcase">
            {featured.map((project, index) => (
              <article className="editorialWorkItem" key={project.slug}>
                <Link className="editorialWorkLink" to={`/projects/${project.slug}`}>
                  <div className={`showcaseMedia catalogMedia--${project.slug}`}><img src={getProjectPresentation(project).cover} alt={getProjectPresentation(project).coverAlt} loading="lazy" /></div>
                  <div className="showcaseInfo"><div><p className="showcaseMeta">{String(index+1).padStart(2,"0")} / {project.category} · {project.type}</p><h3>{project.title.trim()}</h3><p>{project.shortDescription}</p><p className="showcaseStack">{project.technologies.join(" · ")}</p></div><span className="workArrow" aria-hidden="true">↗</span></div>
                </Link>
              </article>
            ))}
          </div>
          <div className="editorialSectionEnd"><Link className="secondaryButton" to="/projects">All projects <span aria-hidden="true">↗</span></Link></div>
        </section>

        <section className="editorialSection homeExperience" aria-labelledby="experience-heading">
          <p className="editorialIndex">03 / Professional impact</p>
          <Reveal><h2 id="experience-heading" className="editorialHeading">Work that makes a difference.</h2></Reveal>
          <div className="experienceEditorialGrid">
            <div className="impactFeature"><span>Selected achievement / Automation</span><strong>40<span>%</span></strong><p>Improvement to an enterprise PowerShell automation workflow.</p></div>
            <div className="impactStory"><h3>{profile.currentRole}</h3><p className="careerCompany">{profile.currentCompany} · {profile.currentDates}</p><p>{profile.currentSummary}</p><p>My focus is on making data workflows more dependable, understandable and efficient.</p><Link className="secondaryButton" to="/about#experience">Explore my experience ↗</Link></div>
          </div>
        </section>
        <section className="editorialSection homeCapabilities" aria-labelledby="capabilities-heading">
          <p className="editorialIndex">04 / Exploration</p>
          <Reveal><h2 id="capabilities-heading" className="editorialHeading">Always learning.</h2></Reveal>
          <div className="explorationIntro"><p>{profile.direction}</p><Link className="secondaryButton" to="/lab">Visit the lab ↗</Link></div>
        </section>

        <section id="outside-work" className="editorialSection homePersonal">
          <p className="editorialIndex">05 / Outside work</p>
          <Reveal><h2 className="editorialHeading">More than technology.</h2><p>Formula 1, fitness, travel, reading, volleyball and volunteering are some of the things I enjoy outside of work.</p><Link className="secondaryButton" to="/about">More about me ↗</Link></Reveal>
        </section>
      </div>
    </main>
  );
}
