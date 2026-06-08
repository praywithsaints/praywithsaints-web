"use client";

import { DEVOTIONS } from "@/content/devotions";
import { useSettings } from "@/settings/SettingsContext";

const BASE = { title: 22, body: 21, note: 15 };

export default function DevotionView({ contentKey }: { contentKey: string }) {
  const { fontScale } = useSettings();
  const devotion = DEVOTIONS[contentKey];

  if (!devotion) {
    return <p className="text-ink-muted">Content not found.</p>;
  }

  const bodySize = BASE.body * fontScale;

  return (
    <div>
      {devotion.intro && (
        <p className="mb-4 text-sm leading-relaxed text-ink-muted">{devotion.intro}</p>
      )}

      {devotion.blocks.map((block, i) => {
        if (block.kind === "heading") {
          return (
            <h2
              key={i}
              className="mb-2 mt-3 font-serif font-semibold uppercase tracking-wide text-brand"
              style={{ fontSize: bodySize * 0.95 }}
            >
              {block.text}
            </h2>
          );
        }
        if (block.kind === "note") {
          return (
            <p
              key={i}
              className="mb-4 font-serif italic text-ink-muted"
              style={{ fontSize: BASE.note * fontScale, lineHeight: 1.5 }}
            >
              {block.text}
            </p>
          );
        }
        return (
          <div key={i} className="mb-4 rounded-xl border border-line bg-card p-4">
            <h3 className="font-serif font-bold text-brand-dark" style={{ fontSize: BASE.title * fontScale }}>
              {block.title}
            </h3>
            {block.note && (
              <p className="font-serif font-medium text-accent" style={{ fontSize: BASE.note * fontScale }}>
                {block.note}
              </p>
            )}
            <p
              className="mt-2 whitespace-pre-line font-serif text-ink"
              style={{ fontSize: bodySize, lineHeight: 1.5 }}
            >
              {block.text}
            </p>
          </div>
        );
      })}
    </div>
  );
}
