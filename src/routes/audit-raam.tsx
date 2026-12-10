import { createFileRoute, Link } from "@tanstack/react-router";
import { useId, useRef, useState } from "react";
import { LibappButton } from "@/components/ui/LibappButton";
import { LibappMessageInfo } from "@/components/ui/LibappMessageInfo";
import { validateAuditInput } from "@/lib/raam-audit";

export const Route = createFileRoute("/audit-raam")({
  head: () => ({ meta: [{ title: "Audit RAAM 1.1 — App-UI-kit" }, { name: "description", content: "Analyse IA d'un composant selon le RAAM 1.1, avec corrections proposées." }] }),
  component: AuditRaam,
});

function AuditRaam() {
  const id = useId();
  const fieldRef = useRef<HTMLTextAreaElement>(null);
  const [input, setInput] = useState("");
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit() {
    if (loading) return;
    const invalid = validateAuditInput(input);
    setFieldError(invalid);
    if (invalid) { fieldRef.current?.focus(); return; }
    setError(null); setResult(""); setLoading(true);
    try {
      const res = await fetch("/api/audit-raam", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ input }) });
      if (!res.ok || !res.body) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        setError(data?.error ?? "L'analyse a échoué. Réessayez.");
        return;
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        setResult((r) => r + decoder.decode(value, { stream: true }));
      }
    } catch {
      setError("Connexion perdue pendant l'analyse. Réessayez.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen" style={{ background: "var(--color-bg-default)" }}>
      <main className="mx-auto min-h-screen max-w-[390px] px-4 pt-6 pb-32" style={{ fontFamily: "var(--font-body)", color: "var(--color-text-primary)" }}>
        <Link to="/" className="inline-flex min-h-11 items-center font-semibold">‹ Retour au kit</Link>
        <h1 className="mt-2 text-xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>Audit RAAM 1.1</h1>
        <p className="mt-2">Collez le code ou la description d’un composant. L’IA repère les écarts au RAAM 1.1 et propose des corrections.</p>

        <label htmlFor={id} className="mt-6 block font-semibold">Code ou description du composant</label>
        <textarea
          id={id}
          ref={fieldRef}
          value={input}
          onChange={(e) => { setInput(e.target.value); if (fieldError) setFieldError(null); }}
          aria-invalid={fieldError ? true : undefined}
          aria-describedby={fieldError ? `${id}-err` : undefined}
          rows={10}
          className="mt-2 w-full rounded-xl border p-3 font-mono text-sm"
          style={{ background: "var(--color-bg-surface)", borderColor: fieldError ? "var(--color-border-status-danger)" : "var(--color-text-secondary)" }}
          placeholder={'<button><Icon name="close" /></button>'}
        />
        {fieldError && <p id={`${id}-err`} className="mt-1 font-semibold" style={{ color: "var(--color-text-status-danger)" }}>⚠ {fieldError}</p>}

        {error && <div role="alert" className="mt-4"><LibappMessageInfo status="danger" message={error} /></div>}

        <section aria-live="polite" aria-busy={loading} className="mt-6">
          {loading && !result && <p role="status">Analyse en cours…</p>}
          {result && (
            <div className="rounded-xl p-4 shadow-[var(--shadow-elevated)] whitespace-pre-wrap break-words text-sm" style={{ background: "var(--color-bg-surface)" }} data-testid="audit-result">
              {result}
            </div>
          )}
        </section>
      </main>
      <div className="fixed inset-x-0 bottom-0 mx-auto max-w-[390px] border-t px-4 pt-3" style={{ background: "var(--color-bg-surface)", paddingBottom: "max(12px, env(safe-area-inset-bottom))" }}>
        <LibappButton variant="primary" size="lg" className="w-full max-w-none" onClick={submit}>
          {loading ? "Analyse en cours…" : "Analyser le composant"}
        </LibappButton>
      </div>
    </div>
  );
}
