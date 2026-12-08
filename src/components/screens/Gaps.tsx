import type { ReactNode } from "react";
import { Children, Fragment, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Tag } from "@/components/ui/Tag";

/** Encadre un élément construit hors kit, faute de composant LibApp correspondant. */
export function Missing({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className="relative rounded-lg border-2 border-dashed p-1" style={{ borderColor: "var(--color-border-status-warning)" }} title={`Composant manquant dans le kit : ${name}`}>
      <div className="absolute -top-3 right-2 z-10"><Tag label={`Manquant : ${name}`} type="Filled" color="Red" /></div>
      {children}
    </div>
  );
}

const txt = { color: "var(--color-text-primary)" };
const sub = { color: "var(--color-text-secondary)" };

export function RadioGroup({ label, options, value, onChange, inline = true }: { label?: string; options: string[]; value: string; onChange: (v: string) => void; inline?: boolean }) {
  return (
    <Missing name="Radio">
      <fieldset>
        {label && <legend className="mb-2 text-[14px]" style={sub}>{label}</legend>}
        <div className={inline ? "flex flex-wrap gap-4" : "flex flex-col gap-3"}>
          {options.map((o) => (
            <label key={o} className="flex items-center gap-2 text-[14px]" style={txt}>
              <input type="radio" checked={value === o} onChange={() => onChange(o)} className="h-5 w-5" style={{ accentColor: "var(--color-bg-brand-default)" }} />
              {o}
            </label>
          ))}
        </div>
      </fieldset>
    </Missing>
  );
}

export function Select({ label, options, value, onChange, placeholder }: { label: string; options: string[]; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <Missing name="Select / Liste déroulante">
      <label className="flex flex-col gap-1 text-[14px]" style={sub}>
        {label}
        <select value={value} onChange={(e) => onChange(e.target.value)} className="h-12 rounded-lg border px-3 text-[14px] font-semibold" style={{ ...txt, borderColor: "var(--color-border-primary)", background: "var(--color-bg-surface)" }}>
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((o) => <option key={o}>{o}</option>)}
        </select>
      </label>
    </Missing>
  );
}

export function Switch({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <Missing name="Toggle / Switch">
      <label className="flex items-center justify-between gap-3 text-[14px]" style={txt}>
        {label}
        <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className="relative h-6 w-11 shrink-0 rounded-full focus-visible:ring-2" style={{ background: checked ? "var(--color-bg-brand-default)" : "var(--primitive-color-grey-300)" }}>
          <span className="absolute top-0.5 h-5 w-5 rounded-full transition-all" style={{ left: checked ? 22 : 2, background: "var(--color-bg-surface)" }} />
        </button>
      </label>
    </Missing>
  );
}

export function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex justify-between border-b py-2 text-[13px]" style={{ borderColor: "var(--primitive-color-grey-300)", ...txt, fontWeight: bold ? 700 : 400 }}>
      <span>{label}</span><span>{value}</span>
    </div>
  );
}

export function Accordion({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <Missing name="Accordéon">
      <div className="rounded-lg p-3" style={{ background: "var(--color-bg-surface)" }}>
        <button type="button" onClick={() => setOpen(!open)} className="flex w-full items-center justify-between text-[14px] font-bold" style={txt} aria-expanded={open}>
          {title}{open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        {open && <div className="mt-2">{children}</div>}
      </div>
    </Missing>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-lg p-4 ${className}`} style={{ background: "var(--color-bg-surface)" }}>{children}</div>;
}

/**
 * Stand-in de la « group tile » DCX : une seule carte blanche qui regroupe des
 * tuiles du kit (`LibappTile` en mode groupé), séparées par un filet.
 * classes à passer à chaque tuile : `GROUPED_TILE_CLASS`.
 */
export function TileGroup({ children, className = "" }: { children: ReactNode; className?: string }) {
  const items = Children.toArray(children).filter(Boolean);
  return (
    <Missing name="Group tile (liste groupée de tuiles)">
      <div className={`overflow-hidden rounded-[12px] border border-[var(--color-border-disabled)] bg-[var(--color-bg-surface)] ${className}`}>
        {items.map((child, i) => (
          <Fragment key={i}>
            {i > 0 && <div className="h-px w-full shrink-0" style={{ background: "var(--primitive-color-grey-300)" }} />}
            {child}
          </Fragment>
        ))}
      </div>
    </Missing>
  );
}

/** Neutralise la chrome carte de `LibappTile` pour la mettre dans une `TileGroup`. */
export const GROUPED_TILE_CLASS = "max-w-none! rounded-none! border-0! shadow-none! bg-transparent!";
