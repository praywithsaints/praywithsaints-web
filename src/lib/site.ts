import type { Metadata } from "next";

// Central site config. Set NEXT_PUBLIC_SITE_URL in production to your real domain.
export const SITE = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://praywithsaints.com").replace(/\/$/, ""),
  name: "Pray with Saints",
  shortName: "Pray with Saints",
  description:
    "Catholic prayers and devotions — the Holy Rosary, Chaplet of Divine Mercy, Novenas, Way of the Cross, Marian devotions, and the day's Mass readings and reflection.",
  locale: "en_US",
  themeColor: "#5b3a8c",
} as const;

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  /** false = exclude from sitemap and mark noindex. */
  index?: boolean;
  priority?: number;
  changeFrequency?: "daily" | "weekly" | "monthly";
}

export const ROUTES: RouteMeta[] = [
  { path: "/rosary", title: "The Holy Rosary", description: "Pray the Holy Rosary — opening prayers, the Joyful, Sorrowful, Glorious and Luminous mysteries (with today's set chosen for you), and the concluding prayers.", priority: 1, changeFrequency: "monthly" },
  { path: "/reflection", title: "Today's Reflection", description: "A daily spiritual reflection on the Gospel and the saints, updated each day.", priority: 0.7, changeFrequency: "daily" },
  { path: "/readings", title: "Daily Mass Readings", description: "Today's Catholic Mass readings — the first reading, responsorial psalm, gospel acclamation and gospel.", priority: 0.7, changeFrequency: "daily" },
  { path: "/divine-mercy", title: "Chaplet of Divine Mercy", description: "Pray the Chaplet of Divine Mercy on ordinary Rosary beads, with the opening, decade and concluding prayers.", priority: 0.8, changeFrequency: "monthly" },
  { path: "/prayers", title: "Catholic Prayers", description: "A collection of everyday Catholic prayers: the Our Father, Hail Mary, Glory Be, Acts of Faith, Hope and Love, the Morning Offering and more.", priority: 0.8, changeFrequency: "monthly" },
  { path: "/novenas", title: "Novenas", description: "Nine-day novena prayers to the Holy Spirit, the Sacred Heart of Jesus, Saint Joseph and Saint Jude.", priority: 0.8, changeFrequency: "monthly" },
  { path: "/marian", title: "Prayers & Novenas to Mary", description: "Marian devotions — the Angelus, Regina Caeli, Memorare, Sub Tuum Praesidium, Hail Holy Queen and the Three Hail Marys novena.", priority: 0.8, changeFrequency: "monthly" },
  { path: "/perpetual-help", title: "Mother of Perpetual Succor", description: "Devotion to Our Lady of Perpetual Help — the traditional prayer and novena.", priority: 0.8, changeFrequency: "monthly" },
  { path: "/way-of-the-cross", title: "Way of the Cross", description: "Pray the Stations of the Cross — all fourteen stations with the versicle and a meditation for each.", priority: 0.8, changeFrequency: "monthly" },
  { path: "/divine-peace", title: "Divine Peace", description: "Prayers for peace of heart and peace in the world, including the Prayer of Saint Francis.", priority: 0.8, changeFrequency: "monthly" },
  // Utility / placeholder pages — kept out of search results.
  { path: "/prayer-request", title: "Prayer Request", description: "Submit and keep your prayer intentions.", index: false },
  { path: "/favorites", title: "Favorites", description: "Your saved prayers and devotions.", index: false },
  { path: "/notes", title: "Notes", description: "Your personal prayer notes.", index: false },
  { path: "/settings", title: "Settings", description: "Adjust the prayer text size.", index: false },
];

/** Per-page Metadata derived from ROUTES (title template, canonical, OG/Twitter, robots). */
export function pageMetadata(path: string): Metadata {
  const r = ROUTES.find((x) => x.path === path);
  if (!r) return {};
  const fullTitle = `${r.title} · ${SITE.name}`;
  return {
    title: r.title,
    description: r.description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      title: fullTitle,
      description: r.description,
      url: path,
      locale: SITE.locale,
      images: ["/opengraph-image"],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: r.description,
      images: ["/twitter-image"],
    },
    ...(r.index === false ? { robots: { index: false, follow: false } } : {}),
  };
}
