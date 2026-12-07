import type { ReactNode } from "react";

export function MobileFrame({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen justify-center" style={{ background: "var(--color-bg-default)" }}>
      <div
        className="relative flex min-h-screen w-full max-w-[390px] flex-col overflow-x-hidden shadow-2xl"
        style={{ background: "var(--color-bg-default)", fontFamily: "var(--font-body)" }}
      >
        {children}
      </div>
    </div>
  );
}
