import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { site } from "@/config/site";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.title,
  description: site.description,
  ...(site.url ? { url: site.url } : {}),
  knowsAbout: ["AI product development", "SaaS development", "Backend engineering", "Business process automation", "API integrations", "Telegram automation", "Product architecture", "Digital design", "Content production"]
};
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  description: site.description,
  inLanguage: "ru",
  ...(site.url ? { url: site.url } : {})
};
export const metadata: Metadata = {
  ...(site.url ? { metadataBase: new URL(site.url) } : {}),
  title: { default: "AI Product Developer — разработка цифровых продуктов и автоматизация", template: "%s | AI Product Developer" },
  description: site.description,
  applicationName: site.name,
  category: "technology",
  keywords: ["AI Product Developer", "разработка AI-приложений", "разработка SaaS", "создание MVP", "автоматизация бизнеса", "AI-агенты", "Telegram-боты", "backend-разработка", "API-интеграции", "техническое проектирование", "цифровые продукты", "веб-разработка"],
  alternates: site.url ? { canonical: site.url } : undefined,
  openGraph: { type: "website", locale: "ru_RU", siteName: site.name, title: "От идеи до работающего цифрового продукта", description: site.description, ...(site.url ? { url: site.url } : {}) },
  twitter: { card: "summary", title: "AI Product Developer — цифровые продукты и автоматизация", description: site.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } }
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  const schemas = [personSchema, websiteSchema].map(schema => JSON.stringify(schema).replace(/</g, "\\u003c"));
  return <html lang="ru"><body>
    {schemas.map((schema, index) => <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />)}
    <Header /><main>{children}</main><Footer />
  </body></html>;
}
