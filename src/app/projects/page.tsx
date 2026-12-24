import type { Metadata } from "next";
import { projects } from "@/config/site";
import { ProjectCard } from "@/components/project-card";
export const metadata:Metadata={title:"Проекты",description:"Избранные цифровые продукты, AI-инструменты, платформы и системы автоматизации."};
export default function Projects(){return <section className="page wrap"><div className="page-kicker"><span className="eyebrow">SELECTED WORK / 2026</span><span>04 CASES</span></div><h1 className="page-title">Проекты<span className="accent-text">.</span></h1><p className="page-lead">Практика разработки цифровых продуктов: от инфраструктуры и backend-систем до AI-инструментов и платформ.</p><div className="projects-grid">{projects.map(p=><ProjectCard key={p.slug} project={p}/>)}</div></section>}