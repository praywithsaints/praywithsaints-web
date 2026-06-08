"use client";

import { FONT_SCALE_OPTIONS, useSettings } from "@/settings/SettingsContext";

export default function SettingsPage() {
  const { fontScaleId, fontScale, setFontScaleId } = useSettings();

  return (
    <div>
      <h2 className="text-lg font-bold text-brand-dark">Font size</h2>
      <p className="mb-4 mt-0.5 text-sm text-ink-muted">Choose how large the prayer text appears.</p>

      <div className="flex flex-col gap-2">
        {FONT_SCALE_OPTIONS.map((opt) => {
          const active = opt.id === fontScaleId;
          return (
            <button
              key={opt.id}
              onClick={() => setFontScaleId(opt.id)}
              className={`flex items-center justify-between rounded-xl border bg-card px-4 py-3 text-left transition-colors ${
                active ? "border-brand" : "border-line hover:border-brand/50"
              }`}
            >
              <span className={`font-semibold ${active ? "text-brand-dark" : "text-ink"}`}>{opt.label}</span>
              <span className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${active ? "border-brand" : "border-line"}`}>
                {active && <span className="h-2.5 w-2.5 rounded-full bg-brand" />}
              </span>
            </button>
          );
        })}
      </div>

      <p className="mb-2 mt-6 text-xs font-bold uppercase tracking-wide text-ink-muted">Preview</p>
      <div className="rounded-xl border border-line bg-card p-4">
        <h3 className="font-serif font-bold text-brand-dark" style={{ fontSize: 22 * fontScale }}>
          The Hail Mary
        </h3>
        <p className="mt-2 font-serif text-ink" style={{ fontSize: 21 * fontScale, lineHeight: 1.5 }}>
          Hail Mary, full of grace, the Lord is with thee; blessed art thou amongst women, and
          blessed is the fruit of thy womb, Jesus.
        </p>
      </div>
    </div>
  );
}
