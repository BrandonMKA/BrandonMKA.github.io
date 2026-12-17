import { Link } from "react-router-dom";
import FloatingPreview from "./FloatingPreview";
import ProjectVisual from "./ProjectVisual";
import { getProjectPresentation } from "../data/projectPresentation";

export default function WorkPreview({ project }) {
  const presentation = getProjectPresentation(project);
  return (
    <article className="catalogItem">
      <Link className="catalogLink" to={`/projects/${project.slug}`}>
        <div className={`catalogMedia catalogMedia--${project.slug}`}>
          <ProjectVisual project={project} />
        </div>
        <div className="catalogCopy">
          <p className="catalogMeta">{project.category} · {project.type}</p>
          <h2>{project.title.trim()}</h2>
          <p className="catalogDescription">{project.shortDescription}</p>
          <span className="catalogStack">{project.technologies.join(" · ")}</span>
        </div>
        <span className="catalogArrow" aria-hidden="true">↗</span>
        {presentation.cover && <FloatingPreview src={presentation.cover} />}
      </Link>
    </article>
  );
}
