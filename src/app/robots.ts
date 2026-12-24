import type { MetadataRoute } from "next";
import { site } from "@/config/site";
export default function robots():MetadataRoute.Robots{return {rules:[{userAgent:"*",allow:"/"},{userAgent:"OAI-SearchBot",allow:"/"},{userAgent:"Googlebot",allow:"/"},{userAgent:"Yandex",allow:"/"}],sitemap:`${site.url}/sitemap.xml`};}