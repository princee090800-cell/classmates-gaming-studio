import type { MetadataRoute } from "next";

const base = "https://princee090800-cell.github.io/classmates-gaming-studio";
const routes = ["", "/studio", "/gaming", "/setups", "/games", "/pricing", "/booking", "/squad-booking", "/gallery", "/community", "/events", "/about", "/contact", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: `${base}${r}`, lastModified: new Date(), changeFrequency: "weekly", priority: r === "" ? 1 : 0.8 }));
}
