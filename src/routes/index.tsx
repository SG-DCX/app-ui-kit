import { createFileRoute } from "@tanstack/react-router";
import { LibappButton } from "@/components/ui/LibappButton";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "App-UI-kit — DS App Société Générale" }, { name: "description", content: "Kit des 30 composants LibApp Société Générale." }] }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen" style={{ background: "var(--color-bg-default)" }}>
      <main className="mx-auto min-h-screen max-w-[390px] p-6 shadow-lg" style={{ background: "var(--color-bg-default)" }}>
        <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>App-UI-kit</h1>
        <p className="mt-2 mb-6" style={{ fontFamily: "var(--font-body)" }}>
          Kit LibApp Société Générale : 30 composants prêts dans src/components/ui.
        </p>
        <div className="flex flex-col gap-3">
          <LibappButton variant="primary">Bouton principal</LibappButton>
          <LibappButton variant="secondary">Bouton secondaire</LibappButton>
        </div>
      </main>
    </div>
  );
}
