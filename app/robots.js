import { SITE } from "../lib/game";
export default function robots() { return { rules: [{ userAgent: "*", allow: "/", disallow: ["/r", "/api/"] }], sitemap: SITE + "/sitemap.xml" }; }
