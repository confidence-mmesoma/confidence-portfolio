import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://confidence-portfolio-rho.vercel.app",
      lastModified: new Date(),
      priority: 1,
    },
  ];
}