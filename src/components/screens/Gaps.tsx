import type { ReactNode } from "react";
import { useEffect, useId, useState } from "react";
import * as SwitchPrimitives from "@radix-ui/react-switch";
import { AppIcon } from "@/components/icons/AppIcon";
import { Tag } from "@/components/ui/Tag";
import { detectSwitchPlatform, type SwitchPlatform } from './switch-platform';

/** Encadre un élément construit hors kit, faute de composant LibApp correspondant. */
export function Missing({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className="relative rounded-lg border-2 border-dashed p-1" style={{ borderColor: "var(--color-border-status-warning)" }} title={`Composant manquant dans le kit : ${name}`}>
      <div className="absolute -top-3 right-2 z-10"><Tag label={`Manquant : ${name}`} type="Filled" color="Red" /></div>
      {children}
    </div>
  );
}

/** Pastille « À vérifier dans le Storybook » pour un composant dont l'existence n'est pas confirmée. */
export function ToVerifyTag({ name }: { name?: string }) {
  return (
    <span className="inline-flex items-center rounded-[4px] border px-2 py-[2px] text-[13px] font-semibold" style={{ borderColor: "var(--color-border-status-warning)", color: "var(--color-text-status-warning)", background: "var(--color-bg-status-warning-light)" }}>
      {name ? `À vérifier : ${name}` : "À vérifier dans le Storybook"}
    </span>
  );
}

/** Enveloppe l'usage d'un composant non confirmé dans le Storybook (pointillés orange). */
export function ToVerify({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className="relative rounded-lg border-2 border-dashed p-1" style={{ borderColor: "var(--color-border-status-warning)" }} title={`Vérifier que ${name} existe dans le Storybook`}>
      <div className="absolute -top-3 right-2 z-10"><ToVerifyTag name={name} /></div>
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

export function Switch({ label, checked, onChange, platform = 'auto', disabled = false }: { label: string; checked: boolean; onChange: (v: boolean) => void; platform?: SwitchPlatform | 'auto'; disabled?: boolean }) {
  const id = useId();
  const [detected, setDetected] = useState<SwitchPlatform>('ios');
  useEffect(() => { setDetected(detectSwitchPlatform(navigator.userAgent)); }, []);
  return (
    <div className="flex items-center justify-between gap-3 text-[14px] text-[var(--color-text-primary)] font-[family-name:var(--font-body)]">
      <label htmlFor={id} className="min-w-0">{label}</label>
      <SwitchPrimitives.Root id={id} checked={checked} onCheckedChange={onChange} disabled={disabled} data-platform={platform === 'auto' ? detected : platform} className="system-switch">
        <SwitchPrimitives.Thumb className="system-switch-thumb" />
      </SwitchPrimitives.Root>
    </div>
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
        <button type="button" onClick={() => setOpen(!open)} className="flex w-full items-center justify-between text-[14px] font-semibold" style={txt} aria-expanded={open}>
          {title}<AppIcon name="chevron-down" size={16} className={open ? "rotate-180" : undefined} />
        </button>
        {open && <div className="mt-2">{children}</div>}
      </div>
    </Missing>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-lg p-4 ${className}`} style={{ background: "var(--color-bg-surface)" }}>{children}</div>;
}


