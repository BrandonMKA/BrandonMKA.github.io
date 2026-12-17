import { Link } from "react-router-dom";
import { projects } from "../data/siteData";
import { profile } from "../data/profile";
import ChapterScroll from "../components/ChapterScroll";
import ProjectVisual from "../components/ProjectVisual";

const capabilities = [
  ["Ingest", "Connect to sources and capture data."],
  ["Transform", "Model and prepare consistent datasets."],
  ["Validate", "Test assumptions and investigate quality issues."],
  ["Deliver", "Publish reliable information for analysis."]
];

export default function Home() {
  const featured = projects.filter(project => project.featured);
  return (
    <main className="editorialHome cinematicHome">
      <ChapterScroll />
      <section className="portraitHero heroV3 cinematicHero" aria-labelledby="hero-name">
        <div className="heroV3Inner">
          <div className="heroV3Identity">
            <p className="heroV3Kicker">Data engineering · Automation · Analytics</p>
            <h1 id="hero-name" className="heroStatement">Building reliable systems from <em>complex data.</em></h1>
            <p className="heroV3Descriptor">{profile.currentRole} at {profile.currentCompany}. Interested in the engineering behind trustworthy information.</p>
            <a className="heroV3Work" href="#selected-work">Explore my work <span aria-hidden="true">↓</span></a>
          </div>
          <figure className="heroV3Portrait">
            <img src="/images/headshot.png" alt="Brandon Aulac" fetchPriority="high" />
            <figcaption>Brandon Aulac · Connecticut</figcaption>
          </figure>
        </div>
        <div className="heroV3Bottom"><span>Computer Science &amp; Engineering</span><a href="#selected-work">Scroll to explore <span aria-hidden="true">↓</span></a></div>
      </section>
      <div className="homeEditorialContainer">
        <section id="selected-work" className="editorialSection homeSelected storySection" aria-labelledby="work-heading">
          <p className="editorialIndex">Selected work</p>
          <div className="storyHeading"><h2 id="work-heading" className="editorialHeading">From raw data to meaningful insights.</h2><p>Systems I&apos;ve built, the problems they solve, and the engineering decisions behind them.</p></div>
          <div className="featuredShowcase">
            {featured.map(project => (
              <article className="editorialWorkItem" key={project.slug}>
                <Link className="editorialWorkLink" to={`/projects/${project.slug}`}>
                  <div className={`showcaseMedia catalogMedia--${project.slug}`}><ProjectVisual project={project} /></div>
                  <div className="showcaseInfo"><div><p className="showcaseMeta">{project.category} · {project.type}</p><h3>{project.title.trim()}</h3><p>{project.shortDescription}</p><p className="showcaseStack">{project.technologies.join(" · ")}</p></div><span className="workArrow" aria-hidden="true">↗</span></div>
                </Link>
              </article>
            ))}
          </div>
          <div className="editorialSectionEnd"><Link className="secondaryButton" to="/projects">All projects <span aria-hidden="true">↗</span></Link></div>
        </section>
        <section className="editorialSection homeCapabilities storySection" aria-labelledby="capabilities-heading">
          <p className="editorialIndex">My approach</p>
          <h2 id="capabilities-heading" className="editorialHeading">Good data starts with good engineering.</h2>
          <ol className="approachFlow">{capabilities.map(([title,detail]) => <li key={title}><h3>{title}</h3><p>{detail}</p></li>)}</ol>
          <div className="explorationIntro"><p>{profile.direction}</p><Link className="secondaryButton" to="/lab">Explore the lab ↗</Link></div>
        </section>
        <section className="editorialSection homeExperience storySection" aria-labelledby="experience-heading">
          <p className="editorialIndex">Professional experience</p>
          <h2 id="experience-heading" className="editorialHeading">Making workflows more dependable.</h2>
          <div className="experienceEditorialGrid">
            <div className="impactFeature"><span>Enterprise automation</span><strong>40<span>%</span></strong><p>Improvement to an enterprise PowerShell automation workflow during my internship at Nassau.</p></div>
            <div className="impactStory"><h3>{profile.currentRole}</h3><p className="careerCompany">{profile.currentCompany} · {profile.currentDates}</p><p>{profile.currentSummary}</p><ul>{profile.currentHighlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul><Link className="secondaryButton" to="/about#experience">Explore my experience ↗</Link></div>
          </div>
        </section>
        <section id="introduction" className="editorialSection homePersonal storySection">
          <p className="editorialIndex">Behind the work</p>
          <div className="storyHeading"><h2 className="editorialHeading">A little about me.</h2><div><p>I&apos;m a Computer Science and Engineering graduate from UConn with a background in data quality, automation, cloud infrastructure and software development.</p><p>Outside work, I enjoy {profile.interests.slice(0,-1).join(", ").toLowerCase()} and {profile.interests.at(-1).toLowerCase()}.</p><Link className="secondaryButton" to="/about">More about me ↗</Link></div></div>
        </section>
      </div>
    </main>
  );
}
