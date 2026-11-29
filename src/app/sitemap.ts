import type { MetadataRoute } from "next";
import { toAbsoluteUrl } from "@/lib/seo";

const PUBLIC_ROUTES: Array<{
  path: string;
  changeFrequency: "weekly" | "monthly";
  priority: number;
}> = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/work", changeFrequency: "weekly", priority: 0.9 },
  { path: "/about", changeFrequency: "monthly", priority: 0.85 },
  { path: "/work/essdee", changeFrequency: "monthly", priority: 0.8 },
  { path: "/work/92", changeFrequency: "monthly", priority: 0.8 },
  { path: "/work/aerele", changeFrequency: "monthly", priority: 0.8 },
  { path: "/work/andrometiq", changeFrequency: "monthly", priority: 0.8 },
  {
    path: "/work/tata-capital-wealth",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  { path: "/work/meerolink", changeFrequency: "monthly", priority: 0.8 },
  { path: "/work/verizon-ucaas", changeFrequency: "monthly", priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-04-01T00:00:00.000Z");

  return PUBLIC_ROUTES.map((route) => ({
    url: toAbsoluteUrl(route.path),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
