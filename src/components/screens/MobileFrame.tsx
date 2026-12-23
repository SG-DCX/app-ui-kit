import { Link } from "@tanstack/react-router";
import type { ReactNode, RefObject } from "react";

export function MobileFrame({ children, previewLabel, mobileRef }: { children: ReactNode; previewLabel?: string | undefined; mobileRef?: RefObject<HTMLDivElement | null> }) {
  return (
    <div className="flex min-h-screen flex-col items-center" style={{ background: "var(--color-bg-default)" }}>
      <Link to="/" className="hidden w-full max-w-[390px] py-3 text-sm font-semibold text-[var(--color-text-secondary)] focus-visible:outline-2 focus-visible:outline-offset-2 sm:block">← Accueil du kit</Link>
      {previewLabel && <p className="my-3 w-full max-w-[390px] px-4 text-center text-sm font-semibold text-[var(--color-text-status-info)]" role="status">{previewLabel}</p>}
      <div
        ref={mobileRef}
        className="relative flex min-h-screen w-full max-w-[390px] flex-col overflow-x-clip shadow-2xl"
        style={{ background: "var(--color-bg-default)", fontFamily: "var(--font-body)" }}
      >
        {children}
      </div>
    </div>
  );
}
