// Server-side fetch + parse for daily content. Used by the API route handlers
// (which proxy these to the browser, avoiding CORS).
//
//  - Daily Readings  → Universalis (JSONP feed)
//  - Today's Reflection → Evangelizo publication API

const UNIVERSALIS_REGION = "Asia.India";

export interface Reading {
  label: string;
  heading?: string;
  source?: string;
  text: string;
}

export interface DailyReadings {
  date: string;
  day: string;
  readings: Reading[];
}

export interface Reflection {
  dateDisplayed: string;
  liturgicTitle: string;
  title: string;
  text: string;
  author?: string;
  source?: string;
}

/** Strip HTML tags and decode the common entities these feeds emit. */
function htmlToText(input: unknown): string {
  if (typeof input !== "string" || !input) return "";
  let s = input
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n\n")
    .replace(/<\/div>/gi, "\n")
    .replace(/<\/li>/gi, "\n")
    .replace(/<[^>]+>/g, "");
  s = s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)));
  s = s.replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)));
  const named: Record<string, string> = {
    "&nbsp;": " ", "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&apos;": "'",
    "&rsquo;": "’", "&lsquo;": "‘", "&ldquo;": "“", "&rdquo;": "”", "&mdash;": "—",
    "&ndash;": "–", "&hellip;": "…",
  };
  s = s.replace(/&[a-z]+;/gi, (m) => named[m.toLowerCase()] ?? m);
  return s.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}

const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);
const ymdCompact = (d: Date) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
const ymdDashed = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export async function fetchDailyReadings(date: Date = new Date()): Promise<DailyReadings> {
  const url = `https://universalis.com/${UNIVERSALIS_REGION}/${ymdCompact(date)}/jsonpmass.js`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`Readings request failed (${res.status})`);
  const raw = await res.text();
  const start = raw.indexOf("(");
  const end = raw.lastIndexOf(")");
  if (start === -1 || end === -1) throw new Error("Unexpected readings format");
  const data = JSON.parse(raw.slice(start + 1, end));

  const order: { key: string; label: string }[] = [
    { key: "Mass_R1", label: "First Reading" },
    { key: "Mass_Ps", label: "Responsorial Psalm" },
    { key: "Mass_R2", label: "Second Reading" },
    { key: "Mass_GA", label: "Gospel Acclamation" },
    { key: "Mass_G", label: "Gospel" },
  ];

  const readings: Reading[] = [];
  for (const { key, label } of order) {
    const r = data[key];
    if (r && r.text) {
      readings.push({
        label,
        heading: r.heading ? htmlToText(r.heading) : undefined,
        source: r.source ? htmlToText(r.source) : undefined,
        text: htmlToText(r.text),
      });
    }
  }
  return { date: htmlToText(data.date ?? ""), day: htmlToText(data.day ?? ""), readings };
}

export async function fetchReflection(date: Date = new Date()): Promise<Reflection> {
  const dateStr = ymdDashed(date);
  const base = `https://publication.evangelizo.ws/AM/days/${dateStr}`;
  const [dayRes, commentaryRes] = await Promise.all([
    fetch(base, { cache: "no-store" }),
    fetch(`${base}/commentary`, { cache: "no-store" }),
  ]);
  if (!commentaryRes.ok) throw new Error(`Reflection request failed (${commentaryRes.status})`);
  const commentary = (await commentaryRes.json())?.data ?? {};
  let dayData: Record<string, unknown> = {};
  if (dayRes.ok) {
    try {
      dayData = (await dayRes.json())?.data ?? {};
    } catch {
      dayData = {};
    }
  }

  const a = commentary.author;
  let author: string | undefined;
  if (typeof a === "string") author = htmlToText(a);
  else if (a && typeof a === "object")
    author = [htmlToText(a.name), htmlToText(a.short_description)].filter(Boolean).join(", ") || undefined;

  return {
    dateDisplayed: typeof dayData.date_displayed === "string" ? dayData.date_displayed : dateStr,
    liturgicTitle: typeof dayData.liturgic_title === "string" ? dayData.liturgic_title : "",
    title: htmlToText(commentary.title) || "Reflection",
    text: htmlToText(commentary.description),
    author,
    source: htmlToText(commentary.source) || undefined,
  };
}
