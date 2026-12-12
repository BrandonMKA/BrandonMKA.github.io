import { useState } from "react";
import WorkPreview from "../components/WorkPreview";
import { projects } from "../data/siteData";

const filters = ["All", ...new Set(projects.map(project => project.category))];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [view, setView] = useState("list");
  const visible = projects.filter(project => filter === "All" || project.category === filter);
  return (
    <main className="editorialPage workCatalog">
      <header className="editorialPageHeader">
        <p className="editorialIndex">Selected work / 01</p>
        <h1>Work with purpose<span className="editorialAccent">.</span></h1>
        <p>Selected projects across software, cloud applications and analytics. A closer look at the problem, the process and what I learned.</p>
      </header>
      <section className="catalogControls" aria-label="Project display options">
        <div className="catalogFilters" role="group" aria-label="Filter projects">
          {filters.map(item => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}<span>{item==="All"?projects.length:projects.filter(p=>p.category===item).length}</span></button>)}
        </div>
        <div className="catalogView" role="group" aria-label="Layout">
          <button type="button" aria-pressed={view==="list"} onClick={()=>setView("list")}>List</button>
          <button type="button" aria-pressed={view==="grid"} onClick={()=>setView("grid")}>Grid</button>
        </div>
      </section>
      <p className="catalogCount" role="status">{visible.length} {visible.length===1?"project":"projects"}</p>
      <section className={`catalogItems catalogItems--${view}`} aria-label="Projects">
        {visible.length ? visible.map(project => <WorkPreview key={`${view}-${filter}-${project.slug}`} project={project} index={projects.indexOf(project)} />) :
          <div className="catalogEmpty"><h2>No projects match this filter.</h2><button type="button" className="secondaryButton" onClick={()=>setFilter("All")}>Show all projects</button></div>}
      </section>
    </main>
  );
}
