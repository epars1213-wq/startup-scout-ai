import Link from "next/link";

export default function NotFound() {
  return (
    <div className="premium-card p-8">
      <p className="text-sm font-semibold uppercase text-signal">Nicht gefunden</p>
      <h1 className="mt-2 text-2xl font-semibold text-ink">Diese Seite existiert nicht.</h1>
      <p className="mt-3 text-sm text-muted">Das Dashboard und die Opportunity Intelligence sind weiterhin ohne Login verfuegbar.</p>
      <Link href="/dashboard" className="premium-button mt-5">
        Zum Dashboard
      </Link>
    </div>
  );
}
