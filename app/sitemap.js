import { SITE, services } from "@/lib/data";
export default function sitemap() {
  const pages = ["", "/about", "/services", "/contact", ...services.map((s) => "/services/" + s.slug)];
  return pages.map((p) => ({ url: SITE.url + p, lastModified: new Date() }));
}
