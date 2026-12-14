import { experience } from "../data/siteData";
import { profile } from "../data/profile";
import Reveal from "./Reveal";
const history=[{role:profile.currentRole,company:profile.currentCompany,dates:profile.currentDates,summary:profile.currentSummary,highlights:profile.currentHighlights,skills:profile.currentSkills},...experience];
export default function CareerHistory(){
  return <div className="careerHistory">{history.map((item,index)=><article className="careerEditorialRow" key={item.role}>
    <div className="careerEditorialMeta"><p>{item.dates}</p>{index===0&&<span className="currentRoleLabel">Current role</span>}</div>
    <Reveal><h3>{item.role}</h3><p className="careerCompany">{item.company}</p><p>{item.summary}</p>
      <ul>{(item.highlights??[]).map(highlight=><li key={highlight}>{highlight}</li>)}</ul>
      <div className="tagList">{(item.skills??[]).map(skill=><span key={skill}>{skill}</span>)}</div>
    </Reveal>
  </article>)}</div>;
}
