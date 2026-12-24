import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, site } from "@/config/site";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return projects.map(project => ({ slug: project.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) return { title: "Проект не найден", robots: { index: false, follow: false } };
  const title = `${project.name} — ${project.type}`;
  const description = `${project.summary} ${project.description}`.slice(0, 300);
  const canonical = site.url ? `${site.url}/projects/${project.slug}` : undefined;
  return { title, description, keywords: [project.name, project.type, ...project.stack], alternates: canonical ? { canonical } : undefined, openGraph: { type: "article", title, description, ...(canonical ? { url: canonical } : {}) }, twitter: { card: "summary", title, description } };
}
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  const schema = { "@context": "https://schema.org", "@type": "CreativeWork", name: project.name, description: project.description, genre: project.type, keywords: project.stack.join(", "), creator: { "@type": "Person", name: site.name }, ...(site.url ? { url: `${site.url}/projects/${project.slug}` } : {}) };
  return <article className={`page wrap case-page accent-${project.accent}`}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <Link href="/projects" className="back-link">← Все проекты</Link>
    <div className="case-hero"><span className="eyebrow">{project.number} / CASE STUDY · {project.stage}</span><h1 className="page-title">{project.name}<span className="accent-text">.</span></h1><p className="page-lead">{project.summary}</p><div className="case-art"><div className="art-grid"/><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><span className="art-word">{project.name}</span><span className="art-node"/></div></div>
    <div className="case-details"><div><span className="eyebrow">OVERVIEW</span><h2>О проекте</h2><p>{project.description}</p></div><div><span className="eyebrow">MY ROLE</span><h2>Моя роль</h2><p>{project.role}</p></div><div><span className="eyebrow">TECH STACK</span><h2>Технологии</h2><div className="tag-list">{project.stack.map(technology => <span key={technology}>{technology}</span>)}</div></div><div><span className="eyebrow">STATUS</span><h2>Стадия</h2><p>{project.stage}. Описание отражает текущий статус проекта и не содержит неподтверждённых метрик.</p></div></div>
    <div className="case-next"><span className="eyebrow">NEXT STEP</span><h2>Есть похожая задача?</h2><Link className="button button-primary" href="/contact">Обсудить проект ↗</Link></div>
  </article>;
}
