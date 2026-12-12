import { Link, useParams } from "react-router-dom";
import { projects } from "../data/siteData";
import { getProjectPresentation } from "../data/projectPresentation";
import NotFound from "./NotFound";

function CaseSection({ id, number, title, children }) {
  return <section id={id} className="caseEditorialSection"><p className="editorialIndex">{number} / {title}</p><div><h2>{title}</h2>{children}</div></section>;
}
function CaseList({ items }) {
  return <ul className="caseEditorialList">{items.map(item=><li key={item}>{item}</li>)}</ul>;
}
export default function ProjectCaseStudy() {
  const { slug } = useParams();
  const index = projects.findIndex(item=>item.slug===slug);
  if (index<0) return <NotFound />;
  const project = projects[index];
  const presentation = getProjectPresentation(project);
  const next = projects[(index+1)%projects.length];
  const sections = [["overview","Overview"],["problem","Problem"],["role","My role"],["approach","Approach"],...(presentation.steps.length?[["architecture","Workflow"]]:[]),["challenges","Challenges"],["results","Results"],["lessons","Lessons"],["gallery","Gallery"]];
  return <main className="editorialPage caseEditorial">
    <header className="editorialPageHeader caseEditorialHeader">
      <Link className="caseBack" to="/projects">← All work</Link>
      <p className="editorialIndex">Case study / {String(index+1).padStart(2,"0")} · {project.category}</p>
      <h1>{project.title.trim()}<span className="editorialAccent">.</span></h1>
      <p>{project.shortDescription}</p>
      <div className="caseEditorialFacts">
        <div><span>Context</span><strong>{project.client}</strong></div>
        <div><span>Type</span><strong>{project.type}</strong></div>
        <div><span>Source</span>{project.github?<a href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>:<strong>Not listed</strong>}</div>
      </div>
    </header>
    <figure className={`caseEditorialCover catalogMedia--${project.slug}`}>
      <img src={presentation.cover} alt={presentation.coverAlt} fetchPriority="high" />
    </figure>
    <nav className="caseEditorialNav" aria-label="Case study sections">{sections.map(([id,label])=><a href={`#${id}`} key={id}>{label}</a>)}</nav>
    <CaseSection id="overview" number="01" title="Overview"><p>{project.overview}</p><div className="tagList">{project.technologies.map(item=><span key={item}>{item}</span>)}</div></CaseSection>
    <CaseSection id="problem" number="02" title="The problem"><p>{project.problem}</p></CaseSection>
    <CaseSection id="role" number="03" title="My contribution"><CaseList items={project.role}/></CaseSection>
    <CaseSection id="approach" number="04" title="Technical approach"><CaseList items={project.approach}/></CaseSection>
    {presentation.steps.length>0 && <section id="architecture" className="caseWorkflow"><p className="editorialIndex">05 / Technical illustration</p><h2>{presentation.flowTitle}</h2><p>Simplified conceptual workflow, not a deployment topology.</p><ol>{presentation.steps.map(([label,detail],i)=><li key={label}><span>{String(i+1).padStart(2,"0")}</span><h3>{label}</h3><p>{detail}</p></li>)}</ol></section>}
    <CaseSection id="challenges" number="06" title="Challenges"><CaseList items={project.challenges}/></CaseSection>
    <CaseSection id="results" number="07" title="Results"><CaseList items={project.results}/></CaseSection>
    <CaseSection id="lessons" number="08" title="Lessons and next steps"><p>{project.lessons}</p></CaseSection>
    <section id="gallery" className="editorialSection caseEditorialGallery"><p className="editorialIndex">09 / Project imagery</p><h2 className="editorialHeading">A closer look.</h2><div>{project.gallery.map((image,i)=><figure key={image}><a href={image} target="_blank" rel="noreferrer"><img src={image} alt={presentation.captions[i]??`${project.title.trim()} image ${i+1}`} loading="lazy"/></a><figcaption>{String(i+1).padStart(2,"0")} / {presentation.captions[i]??"Project image"} <span>Open full image ↗</span></figcaption></figure>)}</div></section>
    <Link className="nextCase" to={`/projects/${next.slug}`}><div><p className="editorialIndex">Next project / {String((index+1)%projects.length+1).padStart(2,"0")}</p><h2>{next.title.trim()}</h2></div><span aria-hidden="true">↗</span></Link>
  </main>;
}
