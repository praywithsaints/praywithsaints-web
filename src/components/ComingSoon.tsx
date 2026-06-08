export default function ComingSoon({ title }: { title: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="mb-3 text-5xl">🕊️</div>
      <h2 className="text-2xl font-extrabold text-brand-dark">{title}</h2>
      <p className="mt-2 text-ink-muted">Coming soon.</p>
    </div>
  );
}
