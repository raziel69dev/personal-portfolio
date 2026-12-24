import Link from "next/link";
type Project = {slug:string;number:string;name:string;type:string;summary:string;stage:string;stack:readonly string[];accent:string};
const marks: Record<string,string> = {
  "Animal Cartoon Studio":"ACS",
  "Social Listening & Lead Intelligence":"SOCIAL / AI",
  "Telegram Desktop Bridge":"TDB",
  "Website Analytics Alerts":"ANALYTICS",
  "Personal AI":"PERSONAL AI",
  "Content Factories":"CONTENT",
};
export function ProjectCard({project:p}:{project:Project}) {
  return <Link href={`/projects/${p.slug}`} className={`project-card accent-${p.accent}`}>
    <div className="project-card-top"><span className="project-number">{p.number} / CASE</span><span className="project-arrow">↗</span></div>
    <div className="project-art"><div className="art-grid"/><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><span className="art-word">{marks[p.name] ?? p.name}</span><span className="art-node"/></div>
    <div className="project-info"><span className="eyebrow">{p.type}</span><h3>{p.name}</h3><p>{p.summary}</p><div className="project-meta"><span>{p.stage}</span><span>{p.stack.slice(0,3).join(" · ")}</span></div></div>
  </Link>;
}
