"use client";

import { useSettings } from "@/settings/SettingsContext";

interface Props {
  title: string;
  text: string;
  note?: string;
  step?: number;
}

// Base sizes (px) before the user's font-scale multiplier.
const BASE = { title: 22, body: 21, note: 15 };

export default function PrayerCard({ title, text, note, step }: Props) {
  const { fontScale } = useSettings();
  const bodySize = BASE.body * fontScale;

  return (
    <div className="mb-4 rounded-xl border border-line bg-card p-4">
      <div className="mb-2 flex items-center gap-2">
        {step !== undefined && (
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
            {step}
          </span>
        )}
        <div className="flex-1">
          <h3 className="font-serif font-bold text-brand-dark" style={{ fontSize: BASE.title * fontScale }}>
            {title}
          </h3>
          {note && (
            <p className="font-serif font-medium text-accent" style={{ fontSize: BASE.note * fontScale }}>
              {note}
            </p>
          )}
        </div>
      </div>
      <p
        className="whitespace-pre-line font-serif text-ink"
        style={{ fontSize: bodySize, lineHeight: 1.5 }}
      >
        {text}
      </p>
    </div>
  );
}
