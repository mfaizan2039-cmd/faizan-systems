import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://www.faizansystems.com",
      lastModified: new Date(),
    },
  ];
}