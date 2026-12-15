import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://dodaily.co.in";
  return ["", "/privacy-policy", "/terms-and-conditions"].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));
}