"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
const links = [{href:"/projects",label:"Проекты"},{href:"/creative",label:"Креатив"},{href:"/services",label:"Услуги"},{href:"/about",label:"Обо мне"},{href:"/contact",label:"Контакт"}];
export function Header() {
  const path = usePathname();
  return <header className="header"><Link className="brand" href="/" aria-label="На главную"><span className="brand-mark">D<span>.</span></span><span className="brand-caption">PRODUCT<br/>DEVELOPER</span></Link><nav className="nav">{links.map(l=><Link key={l.href} className={path.startsWith(l.href)?"active":""} href={l.href}>{l.label}</Link>)}</nav><Link className="header-cta" href="/contact">Обсудить проект <span>↗</span></Link><a className="mobile-cta" href="/contact" aria-label="Контакт">↗</a></header>;
}