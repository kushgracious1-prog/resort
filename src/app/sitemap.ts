import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://kymabayresort.com";

  const routes = [
    "",
    "/rooms",
    "/dining",
    "/wellness",
    "/experiences",
    "/offers",
    "/gallery",
    "/location",
    "/about",
    "/contact",
    "/book",
    "/privacy",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
