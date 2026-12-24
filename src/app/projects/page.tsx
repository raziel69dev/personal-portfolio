import type { Metadata } from "next";
import { projects, site } from "@/config/site";
import { ProjectCard } from "@/components/project-card";
export const metadata: Metadata = {
  title: "Портфолио проектов — AI, SaaS и автоматизация",
  description: "Кейсы разработки цифровых продуктов: AI-платформы, SaaS, backend-системы, автоматизация, Telegram-интеграции и медиа-производство.",
  keywords: ["портфолио разработчика", "AI-разработка", "SaaS-проекты", "автоматизация процессов", "Telegram API", "веб-аналитика"],
  alternates: site.url ? { canonical: `${site.url}/projects` } : undefined,
  openGraph: { type: "website", title: "Проекты и кейсы — AI Product Developer", description: "Реальные проекты в разработке цифровых продуктов, AI, автоматизации и медиа.", ...(site.url ? { url: `${site.url}/projects` } : {}) }
};
export default function Projects() {
  return <section className="page wrap"><div className="page-kicker"><span className="eyebrow">SELECTED WORK / 2026</span><span>{String(projects.length).padStart(2,"0")} CASES</span></div><h1 className="page-title">Проекты<span className="accent-text">.</span></h1><p className="page-lead">От цифровых продуктов и AI-систем до автоматизации, инфраструктуры и авторских медиа. У каждого кейса обозначена реальная стадия — от прототипа до развиваемого проекта.</p><div className="projects-grid">{projects.map(p => <ProjectCard key={p.slug} project={p} />)}</div></section>;
}
