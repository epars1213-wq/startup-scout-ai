"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="de">
      <body>
        <main style={{ minHeight: "100vh", padding: 32, fontFamily: "Arial, Helvetica, sans-serif", background: "#f8fafc", color: "#111827" }}>
          <section style={{ maxWidth: 720, border: "1px solid #fecdd3", borderRadius: 8, background: "#fff", padding: 24 }}>
            <p style={{ color: "#be123c", fontWeight: 700, textTransform: "uppercase", fontSize: 12 }}>Startup Scout AI</p>
            <h1 style={{ marginTop: 8, fontSize: 28 }}>Die App konnte nicht geladen werden.</h1>
            <p style={{ lineHeight: 1.6, color: "#475569" }}>
              Ein globaler Laufzeitfehler wurde abgefangen, damit der Browser keine leere weisse Seite zeigt.
            </p>
            <button
              onClick={reset}
              style={{ marginTop: 16, border: 0, borderRadius: 8, background: "#111827", color: "#fff", padding: "10px 14px", fontWeight: 700 }}
            >
              Erneut versuchen
            </button>
          </section>
        </main>
      </body>
    </html>
  );
}
