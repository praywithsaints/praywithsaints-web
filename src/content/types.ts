// Content types (mirrors the native app, English-first; can be localized later).

export interface Prayer {
  id: string;
  title: string;
  text: string;
  note?: string;
}

export interface Mystery {
  index: number;
  title: string;
  meditation: string;
}

export type MysterySetId = "joyful" | "sorrowful" | "glorious" | "luminous";

export interface MysterySet {
  id: MysterySetId;
  name: string;
  traditionalDays: string;
  mysteries: Mystery[];
}

export type Block =
  | { kind: "heading"; text: string }
  | { kind: "note"; text: string }
  | { kind: "prayer"; title: string; note?: string; text: string };

export interface Devotion {
  title: string;
  intro?: string;
  blocks: Block[];
}
