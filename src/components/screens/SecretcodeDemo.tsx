import { useState } from "react";
import { LibappSecretcode } from "@/components/ui/LibappSecretcode";
import { LibappButton } from "@/components/ui/LibappButton";
import { Missing, StatusFrame } from "@/components/screens/Gaps";
import { statusOf } from "@/lib/component-status";

const KEYS = ["0", "3", "1", "7", "5", "4", "9", "2", "8", "6"];
/** Code de démonstration considéré comme correct. */
export const DEMO_CODE = "123456";

/** Démo de câblage : l'écran décide de l'erreur, le composant l'affiche. */
export function SecretcodeDemo({ wrongMessage = "Le code secret saisi est incorrect. Il vous reste 2 tentatives.", onSuccess }: { wrongMessage?: string; onSuccess?: () => void }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState(false);
  const status = statusOf("Secretcode");
  const type = (k: string) => { setError(null); setOk(false); setCode((c) => (c.length < 6 ? c + k : c)); };
  const del = () => { setError(null); setOk(false); setCode((c) => c.slice(0, -1)); };
  const validate = () => {
    if (code.length < 6) setError("Saisissez les 6 chiffres de votre code secret.");
    else if (code !== DEMO_CODE) setError(wrongMessage);
    else { setOk(true); onSuccess?.(); }
  };
  return (
    <div className="flex flex-col items-center gap-6">
      {status === "current" ? (
        <LibappSecretcode filledCount={code.length} onDelete={del} state={error ? "error" : "default"} {...(error ? { errorMessage: error } : {})} className="w-full" />
      ) : (
        <StatusFrame status={status} name="Code secret">
          <LibappSecretcode filledCount={code.length} onDelete={del} state={error ? "error" : "default"} {...(error ? { errorMessage: error } : {})} className="w-full" />
        </StatusFrame>
      )}
      {ok && <p role="status" className="m-0 text-[16px]" style={{ color: "var(--color-text-status-success)" }}>Code validé</p>}
      <LibappButton onClick={validate}>Valider</LibappButton>
      <Missing name="Pavé numérique code secret">
        <div className="grid grid-cols-5 gap-3 p-2">
          {KEYS.map((k) => (
            <button key={k} type="button" onClick={() => type(k)} aria-label={`Chiffre ${k}`} className="h-12 w-12 rounded-md text-[24px]" style={{ background: "var(--color-bg-surface)", boxShadow: "inset 0 0 0 1px var(--color-border-primary)", color: "var(--color-text-primary)" }}>{k}</button>
          ))}
        </div>
      </Missing>
    </div>
  );
}
