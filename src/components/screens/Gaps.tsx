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


/** Widget de compte : ligne du compte + cartes rattachées en dessous, dans une même carte (hors kit). */
export function AccountWidget({ title, number, amount, cards = [] }: { title: string; number: string; amount: string; cards?: { title: string; number: string; amount: string; tag?: string }[] }) {
  const head = { fontFamily: "var(--font-heading, Montserrat, sans-serif)" };
  return (
    <div className="w-full overflow-hidden rounded-[12px] border shadow-sm" style={{ background: "var(--color-bg-surface)", borderColor: "var(--color-border-disabled)" }}>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 p-4">
        <div className="min-w-0"><div className="truncate text-[14px] font-bold" style={{ ...head, ...txt }}>{title}</div><div className="text-[14px]" style={sub}>{number}</div></div>
        <span className="text-[14px] font-bold whitespace-nowrap" style={{ ...head, color: "var(--color-text-status-success)" }}>{amount}</span>
      </div>
      {cards.map((c) => (
        <Fragment key={c.number}>
          <div className="h-px w-full" style={{ background: "var(--primitive-color-grey-300)" }} />
          <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 p-4">
            <span aria-hidden className="h-[26px] w-[40px] shrink-0 rounded-[4px]" style={{ background: "linear-gradient(135deg, var(--primitive-color-yellow-800), var(--primitive-color-orange-800))" }} />
            <div className="min-w-0"><div className="truncate text-[14px] font-bold" style={{ ...head, ...txt }}>{c.title}</div>
              <div className="flex flex-wrap items-center gap-2 text-[14px]" style={sub}>{c.number}{c.tag && <Tag label={c.tag} color="Default" />}</div></div>
            <span className="text-[14px] font-bold whitespace-nowrap" style={{ ...head, ...txt }}>{c.amount}</span>
          </div>
        </Fragment>
      ))}
    </div>
  );
}
