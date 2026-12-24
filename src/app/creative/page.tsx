import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Креатив и контент",
  description: "Портфолио креативных работ: авторский блог, самостоятельно созданные и смонтированные видео, фотография, графический и цифровой дизайн.",
  keywords: ["креативное портфолио", "видеопроизводство", "видеомонтаж", "фотопортфолио", "графический дизайн", "цифровой дизайн", "авторский блог"],
  alternates: site.url ? { canonical: `${site.url}/creative` } : undefined,
  openGraph: { type: "website", title: "Креативное портфолио — видео, фото и дизайн", description: "Авторский контент, видеоработы, фотография и дизайн.", ...(site.url ? { url: `${site.url}/creative` } : {}) },
};

const categories = [
  {
    number: "01",
    title: "Блог и медиа",
    description: "Авторские публикации и развитие собственных медиа-проектов. Здесь будут собраны материалы и ссылки на площадки.",
    note: "Материалы для публикации добавляются",
  },
  {
    number: "02",
    title: "Видео",
    description: "Видеоработы, которые я создавал самостоятельно: идея, подготовка, съёмка и монтаж.",
    note: "Видеоматериалы добавляются",
  },
  {
    number: "03",
    title: "Фотография",
    description: "Фотопортфолио и серии снимков. Галерея будет показывать сами фотографии, а не только описывать их.",
    note: "Фотографии добавляются",
  },
  {
    number: "04",
    title: "Дизайн",
    description: "Графический и цифровой дизайн: визуальные концепции, оформление контента и интерфейсов.",
    note: "Дизайн-работы добавляются",
  },
];

export default function CreativePage() {
  return <section className="page wrap">
    <div className="page-kicker"><span className="eyebrow">VISUAL WORK / SELECTED</span><span>CREATIVE PORTFOLIO</span></div>
    <h1 className="page-title">Креатив и<br/><span className="accent-text">контент.</span></h1>
    <p className="page-lead">Отдельное пространство для работ за пределами разработки: медиа, видео, фотография и дизайн.</p>
    <div className="cap-list">{categories.map(item => <div key={item.number}>
      <b>{item.number}</b><span><strong>{item.title}</strong><small>{item.description}</small><small>{item.note}</small></span>
    </div>)}</div>
    <div style={{marginTop: "48px"}}><Link className="text-link" href="/contact">Обсудить сотрудничество <span>↗</span></Link></div>
  </section>;
}
