import { getProjectPresentation } from "../data/projectPresentation";

export default function ProjectVisual({ project, priority = false }) {
  const presentation = getProjectPresentation(project);
  if (presentation.visual === "architecture") {
    return (
      <div className="architectureVisual" aria-label="Simplified F1 Race Intelligence data architecture">
        <div className="architectureTop"><span>F1 Race Intelligence</span><span>Architecture · v2</span></div>
        <div className="architectureMain">
          <div className="architectureNode"><span>Historical providers</span><strong>Python adapters</strong></div>
          <div className="architectureBranch">
            <div className="architectureNode"><span>Structured records</span><strong>DuckDB warehouse</strong></div>
            <div className="architectureNode"><span>Recorded measurements</span><strong>Local archive</strong></div>
          </div>
          <div className="architectureBranch">
            <div className="architectureNode"><strong>Validated snapshot</strong></div>
            <div className="architectureNode"><strong>Browser partitions</strong></div>
          </div>
          <div className="architectureNode architectureDestination"><span>Interactive analytics</span><strong>React application</strong></div>
        </div>
        <div className="architectureBottom"><span>Local-first · no live service implied</span><span>Release qualification</span></div>
      </div>
    );
  }
  return <img src={presentation.cover} alt={presentation.coverAlt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} />;
}
