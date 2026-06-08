"use client";

import { useCallback, useEffect, useState } from "react";
import type { DailyReadings } from "@/lib/daily";
import { useSettings } from "@/settings/SettingsContext";
import { DailyState } from "@/components/DailyState";

export default function ReadingsPage() {
  const { fontScale } = useSettings();
  const [data, setData] = useState<DailyReadings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/readings");
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error ?? "Request failed");
      setData(json);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load the readings.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (loading || error) {
    return <DailyState loading={loading} error={error} onRetry={load} kind="readings" />;
  }

  const bodySize = 21 * fontScale;

  return (
    <div>
      {data?.date && <p className="text-[13px] text-ink-muted">{data.date}</p>}
      {data?.day && <p className="mb-4 text-lg font-bold text-brand">{data.day}</p>}

      {data?.readings.map((r, i) => (
        <article key={i} className="mb-4 rounded-xl border border-line bg-card p-4 tablet:p-6">
          <p className="text-xs font-bold uppercase tracking-wide text-accent">{r.label}</p>
          {r.source && <p className="mt-0.5 text-[13px] text-ink-muted">{r.source}</p>}
          {r.heading && (
            <p className="mt-2 font-serif font-semibold text-brand-dark" style={{ fontSize: 18 * fontScale }}>
              {r.heading}
            </p>
          )}
          <p
            className="mt-2 whitespace-pre-line font-serif text-ink"
            style={{ fontSize: bodySize, lineHeight: 1.55 }}
          >
            {r.text}
          </p>
        </article>
      ))}
      <p className="mt-2 text-center text-xs text-ink-muted">Readings from Universalis (universalis.com)</p>
    </div>
  );
}
