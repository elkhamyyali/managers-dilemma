import { SITE } from "../lib/game";
export default function sitemap() { return [{ url: SITE, lastModified: new Date(), changeFrequency: "daily", priority: 1 }]; }
