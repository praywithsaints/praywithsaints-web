"use client";

import { useCallback, useEffect, useState } from "react";
import type { Reflection } from "@/lib/daily";
import { useSettings } from "@/settings/SettingsContext";
import { DailyState } from "@/components/DailyState";

export default function ReflectionPage() {
  const { fontScale } = useSettings();
  const [data, setData] = useState<Reflection | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/reflection");
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error ?? "Request failed");
      setData(json);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load the reflection.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (loading || error) {
    return <DailyState loading={loading} error={error} onRetry={load} kind="reflection" />;
  }

  const bodySize = 21 * fontScale;

  return (
    <div>
      {data?.dateDisplayed && <p className="text-[13px] text-ink-muted">{data.dateDisplayed}</p>}
      {data?.liturgicTitle && (
        <p className="mb-4 font-semibold text-brand">{data.liturgicTitle}</p>
      )}

      <article className="rounded-xl border border-line bg-card p-4 tablet:p-6">
        <h2 className="font-serif font-bold text-brand-dark" style={{ fontSize: 22 * fontScale }}>
          {data?.title}
        </h2>
        <p
          className="mt-2 whitespace-pre-line font-serif text-ink"
          style={{ fontSize: bodySize, lineHeight: 1.55 }}
        >
          {data?.text}
        </p>
        {data?.author && <p className="mt-3 text-right font-serif font-medium text-ink-muted">— {data.author}</p>}
        {data?.source && <p className="text-right font-serif text-xs italic text-ink-muted">{data.source}</p>}
      </article>
      <p className="mt-3 text-center text-xs text-ink-muted">Reflection courtesy of Evangelizo.org</p>
    </div>
  );
}
