import { Link } from "react-router-dom";
import FloatingPreview from "./FloatingPreview";
import { getProjectPresentation } from "../data/projectPresentation";

export default function WorkPreview({ project, index }) {
  const presentation = getProjectPresentation(project);
  return (
    <article className="catalogItem">
      <Link className="catalogLink" to={`/projects/${project.slug}`}>
        <div className={`catalogMedia catalogMedia--${project.slug}`}>
          <img src={presentation.cover} alt={presentation.coverAlt} loading="lazy" />
          <span className="catalogMediaIndex" aria-hidden="true">{String(index + 1).padStart(2,"0")}</span>
        </div>
        <div className="catalogCopy">
          <p className="catalogMeta">{project.category} · {project.type}</p>
          <h2>{project.title.trim()}</h2>
          <p className="catalogDescription">{project.shortDescription}</p>
          <span className="catalogStack">{project.technologies.join(" · ")}</span>
        </div>
        <span className="catalogArrow" aria-hidden="true">↗</span>
        <FloatingPreview src={presentation.cover} />
      </Link>
    </article>
  );
}
