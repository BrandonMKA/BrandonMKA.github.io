import { Link } from "react-router-dom";
const explorations=[
  {title:"Data engineering",description:"Exploring how data moves from source to useful, trustworthy information.",topics:"Data modeling · ETL · Quality checks",related:"/projects/f1-analysis"},
  {title:"Cloud systems",description:"Interested in how applications can be designed for reliability and maintainability.",topics:"AWS · APIs · Storage",related:"/projects/sleep-journal"},
  {title:"Practical automation",description:"Finding ways to reduce repetitive work while keeping validation and human review in the loop.",topics:"Python · PowerShell · Validation",related:"/projects/ai-procurement"}
];
export default function Lab(){
  return <main className="editorialPage labPage">
    <header className="editorialPageHeader"><p className="editorialIndex">Lab / 01</p><h1>A space for curiosity<span className="editorialAccent">.</span></h1><p>Topics I want to explore further, alongside the projects that shaped those interests. This is a learning space, not a list of completed experiments.</p></header>
    <section className="editorialSection labTopics" aria-label="Exploration topics">
      {explorations.map((item,i)=><article key={item.title}><p className="editorialIndex">{String(i+1).padStart(2,"0")} / Exploration</p><h2>{item.title}</h2><p>{item.description}</p><p className="labTopicsMeta">{item.topics}</p><Link to={item.related}>Related project ↗</Link></article>)}
    </section><Link className="secondaryButton" to="/projects">View completed work ↗</Link>
  </main>;
}
