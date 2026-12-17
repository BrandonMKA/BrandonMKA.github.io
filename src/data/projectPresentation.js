// Editorial captions and simplified conceptual flows derived from existing case studies.
export const projectPresentation = {
  "f1-race-intelligence": {
    visual: "architecture",
    flowTitle: "Local-first data architecture",
    steps: [["Ingest", "Historical providers and Python adapters"], ["Store", "DuckDB warehouse and local measurement archive"], ["Publish", "Validated snapshots and compressed browser partitions"], ["Explore", "React static application and offline analytics"]],
    captions: []
  },
  "ai-procurement": {
    cover: "/images/Enterprise-Procurement/QuoteReview_Home.png",
    coverAlt: "Procurement document review application home screen",
    flowTitle: "Document extraction and review",
    steps: [
      ["Input", "Purchase order PDFs"],
      ["Extract", "PyMuPDF / OCR"],
      ["Review", "Structured validation and human correction"],
      ["Output", "Supabase / JSON / CSV"]
    ],
    captions: ["Document review interface", "Procurement email example"]
  },
  "sleep-journal": {
    cover: "/images/Sleep-Journal/sleep-journal.png",
    coverAlt: "Sleep journal calendar and entry interface",
    flowTitle: "Journal feature data flow",
    steps: [
      ["Capture", "Written or audio entry"],
      ["Interface", "React / MediaRecorder"],
      ["Integration", "Application API"],
      ["Storage", "DynamoDB entry data and audio metadata"]
    ],
    captions: ["Written journal interface", "Audio journal interface"]
  },
  "f1-analysis": {
    cover: "/images/f1-dashboard/dashboard_preview.png",
    coverAlt: "Formula 1 pit stop analysis Tableau dashboard",
    flowTitle: "Analytics workflow",
    steps: [
      ["Source", "Pit stop dataset"],
      ["Prepare", "Python / Pandas"],
      ["Analyze", "Performance and consistency"],
      ["Present", "Tableau dashboard"]
    ],
    captions: ["Fastest pit stops", "Pit lane trends across seasons", "Average constructor performance"]
  }
};
export function getProjectPresentation(project) {
  return projectPresentation[project.slug] ?? {
    cover: project.image, coverAlt: project.title.trim(), captions: [], steps: []
  };
}
