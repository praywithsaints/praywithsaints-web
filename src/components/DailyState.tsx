"use client";

export function DailyState({
  loading,
  error,
  onRetry,
  kind,
}: {
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  kind: "reflection" | "readings";
}) {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-20 text-ink-muted">
        <span className="h-8 w-8 animate-spin rounded-full border-2 border-line border-t-brand" />
        <p>Loading today’s {kind === "reflection" ? "reflection" : "readings"}…</p>
      </div>
    );
  }
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-20 text-center">
      <p className="text-lg font-bold text-brand-dark">{error}</p>
      <p className="text-ink-muted">Please check your internet connection.</p>
      <button
        onClick={onRetry}
        className="mt-3 rounded-lg bg-brand px-5 py-2 font-bold text-white hover:bg-brand-dark"
      >
        Try again
      </button>
    </div>
  );
}
