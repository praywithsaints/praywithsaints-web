import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.name} — Catholic Prayers & Devotions`,
    short_name: SITE.shortName,
    description: SITE.description,
    start_url: "/rosary",
    display: "standalone",
    background_color: SITE.themeColor,
    theme_color: SITE.themeColor,
    icons: [
      { src: "/icon.png", sizes: "1024x1024", type: "image/png" },
      { src: "/apple-icon.png", sizes: "1024x1024", type: "image/png", purpose: "maskable" },
    ],
  };
}
