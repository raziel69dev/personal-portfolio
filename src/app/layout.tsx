import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { site } from "@/config/site";
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "AI Product Developer — цифровые продукты и автоматизация", template: "%s — Digital Product Developer" },
  description: site.description,
  openGraph: { type: "website", locale: "ru_RU", siteName: site.title, title: "От идеи до работающего цифрового продукта", description: site.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  const person = {"@context":"https://schema.org","@type":"Person","name":"Digital Product Developer","jobTitle":site.title,"description":site.description,"url":site.url};
  return <html lang="ru"><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(person)}}/><Header/><main>{children}</main><Footer/></body></html>;
}