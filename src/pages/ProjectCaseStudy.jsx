import { Link, useParams } from "react-router-dom";
import { projects } from "../data/siteData";
import { getProjectPresentation } from "../data/projectPresentation";
import ProjectVisual from "../components/ProjectVisual";
import NotFound from "./NotFound";

function CaseSection({ id, title, children }) {
  return <section id={id} className="caseEditorialSection"><h2>{title}</h2><div>{children}</div></section>;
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
  const sections = [["overview","Overview"],["problem","Problem"],["role","My role"],["approach","Approach"],...(presentation.steps.length?[["architecture","Workflow"]]:[]),["challenges","Challenges"],["results","Results"],["lessons","Lessons"],...(project.gallery.length?[["gallery","Gallery"]]:[])];
  return <main className="editorialPage caseEditorial">
    <header className="editorialPageHeader caseEditorialHeader">
      <Link className="caseBack" to="/projects">← All work</Link>
      <p className="editorialIndex">Case study · {project.category}</p>
      <h1>{project.title.trim()}<span className="editorialAccent">.</span></h1>
      <p>{project.shortDescription}</p>
      <div className="caseEditorialFacts">
        <div><span>Context</span><strong>{project.client}</strong></div>
        <div><span>Type</span><strong>{project.type}</strong></div>
        <div><span>Source</span>{project.github?<a href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>:<strong>Not listed</strong>}</div>
      </div>
    </header>
    <figure className={`caseEditorialCover catalogMedia--${project.slug}`}>
      <ProjectVisual project={project} priority />
    </figure>
    <nav className="caseEditorialNav" aria-label="Case study sections">{sections.map(([id,label])=><a href={`#${id}`} key={id}>{label}</a>)}</nav>
    <CaseSection id="overview" title="Overview"><p>{project.overview}</p><div className="tagList">{project.technologies.map(item=><span key={item}>{item}</span>)}</div></CaseSection>
    <CaseSection id="problem" title="The problem"><p>{project.problem}</p></CaseSection>
    <CaseSection id="role" title="My contribution"><CaseList items={project.role}/></CaseSection>
    <CaseSection id="approach" title="Technical approach"><CaseList items={project.approach}/></CaseSection>
    {presentation.steps.length>0 && <section id="architecture" className="caseWorkflow"><p className="editorialIndex">Technical architecture</p><h2>{presentation.flowTitle}</h2><p>Simplified conceptual workflow, not a deployment topology.</p><ol>{presentation.steps.map(([label,detail],i)=><li key={label}><span>{String(i+1).padStart(2,"0")}</span><h3>{label}</h3><p>{detail}</p></li>)}</ol></section>}
    <CaseSection id="challenges" title="Challenges"><CaseList items={project.challenges}/></CaseSection>
    <CaseSection id="results" title="Results"><CaseList items={project.results}/></CaseSection>
    <CaseSection id="lessons" title="Lessons and next steps"><p>{project.lessons}</p></CaseSection>
    {project.gallery.length>0 && <section id="gallery" className="editorialSection caseEditorialGallery"><p className="editorialIndex">Project imagery</p><h2 className="editorialHeading">A closer look.</h2><div>{project.gallery.map((image,i)=><figure key={image}><a href={image} target="_blank" rel="noreferrer"><img src={image} alt={presentation.captions[i]??`${project.title.trim()} image ${i+1}`} loading="lazy"/></a><figcaption>{String(i+1).padStart(2,"0")} / {presentation.captions[i]??"Project image"} <span>Open full image ↗</span></figcaption></figure>)}</div></section>}
    {project.documentation && <p className="caseSource"><a href={project.documentation} target="_blank" rel="noreferrer">Read technical documentation and audit evidence ↗</a></p>}
    <Link className="nextCase" to={`/projects/${next.slug}`}><div><p className="editorialIndex">Next project</p><h2>{next.title.trim()}</h2></div><span aria-hidden="true">↗</span></Link>
  </main>;
}
