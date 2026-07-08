import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://faizan-systems.vercel.app",
      lastModified: new Date(),
    },
  ];
}