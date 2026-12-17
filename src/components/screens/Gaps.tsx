import type { ReactNode, ComponentPropsWithoutRef } from "react";
import { forwardRef, useEffect, useId, useState } from "react";
import * as SwitchPrimitives from "@radix-ui/react-switch";
import { X } from "lucide-react";
import { AppIcon } from "@/components/icons/AppIcon";
import { LibappButtonLink } from "@/components/ui/LibappButtonLink";
import { detectSwitchPlatform, type SwitchPlatform } from './switch-platform';

export interface MissingProps extends ComponentPropsWithoutRef<'div'> {
  name: string;
  /** outline annote sans ajouter de retrait au contenu de la maquette. */
  layout?: 'inset' | 'outline';
}

/** Encadre un élément construit hors kit, faute de composant LibApp correspondant. */
export const Missing = forwardRef<HTMLDivElement, MissingProps>(function Missing({ name, children, layout = 'inset', className = '', ...props }, ref) {
  return (
    <div {...props} ref={ref} className={`relative rounded-lg ${layout === 'outline' ? 'outline-2 outline-dashed outline-[var(--color-border-status-warning)]' : 'border-2 border-dashed border-[var(--color-border-status-warning)] p-1'} ${className}`} title={`Composant manquant dans le kit : ${name}`}>
      <div className="absolute -top-3 right-2 z-10"><span className="inline-flex items-center rounded-[4px] px-2 py-[2px] text-[13px] font-semibold" style={{ background: "var(--color-bg-brand-default)", color: "var(--color-text-inverse)" }}>{`Manquant : ${name}`}</span></div>
      {children}
    </div>
  );
});

/** Pastille de statut : orange « À vérifier », bleu « Prochain ». */
export function StatusTag({ status, name }: { status: "to-verify" | "next"; name?: string }) {
  const c = status === "next"
    ? { b: "var(--color-border-status-info)", t: "var(--color-text-status-info)", bg: "var(--color-bg-status-info-light)", l: "Prochain" }
    : { b: "var(--color-border-status-warning)", t: "var(--color-text-status-warning)", bg: "var(--color-bg-status-warning-light)", l: "À vérifier" };
  return (
    <span className="inline-flex items-center rounded-[4px] border px-2 py-[2px] text-[13px] font-semibold" style={{ borderColor: c.b, color: c.t, background: c.bg }}>
      {name ? `${c.l} : ${name}` : status === "next" ? "Prochain — bientôt développé" : "À vérifier dans le Storybook"}
    </span>
  );
}
export const ToVerifyTag = ({ name }: { name?: string }) => <StatusTag status="to-verify" {...(name ? { name } : {})} />;

/** Encadre l'usage d'un composant non confirmé (orange) ou à venir (bleu) dans une maquette. */
export function StatusFrame({ status, name, children }: { status: "to-verify" | "next"; name: string; children: ReactNode }) {
  const color = status === "next" ? "var(--color-border-status-info)" : "var(--color-border-status-warning)";
  return (
    <div className="relative rounded-lg border-2 border-dashed p-1" style={{ borderColor: color }} title={status === "next" ? `${name} sera développé prochainement` : `Vérifier que ${name} existe dans le Storybook`}>
      <div className="absolute -top-3 right-2 z-10"><StatusTag status={status} name={name} /></div>
      {children}
    </div>
  );
}
export const ToVerify = ({ name, children }: { name: string; children: ReactNode }) => <StatusFrame status="to-verify" name={name}>{children}</StatusFrame>;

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

export interface MenuProfileCardProps extends ComponentPropsWithoutRef<'button'> {
  name: string;
  subtitle: string;
  lastConnection: string;
}

/** Preview only: no official profile card is available in LibApp. */
export const MenuProfileCard = forwardRef<HTMLButtonElement, MenuProfileCardProps>(function MenuProfileCard({ name, subtitle, lastConnection, className = '', ...props }, ref) {
  return (
    <div className={`rounded-[var(--tile-radius)] bg-[var(--color-bg-surface)] p-4 shadow-[var(--tile-shadow)] ${className}`}>
      <button ref={ref} type="button" className="flex w-full items-center gap-4 rounded border-0 bg-transparent p-0 text-left text-[var(--color-text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--color-border-brand-default)]" {...props}>
        <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-[var(--color-icon-primary)] text-[var(--color-text-inverse)]"><AppIcon name="user" size={32} /></span>
        <span className="min-w-0 flex-1"><span className="block font-[family-name:var(--font-heading)] text-[14px] font-bold">{name}</span><span className="mt-1 block text-[14px]">{subtitle}</span></span>
        <AppIcon name="chevron-right" variant="compact" size={16} className="shrink-0 text-[var(--color-icon-secondary)]" />
      </button>
      <p className="mb-0 mt-2 border-t border-[var(--grouptile-divider-color)] pt-3 text-[14px] text-[var(--color-text-primary)]"><strong className="font-semibold">Dernière connexion :</strong> {lastConnection}</p>
    </div>
  );
});

export interface MenuRelocatedInfoProps extends ComponentPropsWithoutRef<'section'> {
  onDismiss: () => void;
  onAction: (label: string) => void;
}

/** Preview only: MessageInfo does not expose a title or action slots. */
export const MenuRelocatedInfo = forwardRef<HTMLElement, MenuRelocatedInfoProps>(function MenuRelocatedInfo({ onDismiss, onAction, className = '', ...props }, ref) {
  return (
    <section ref={ref} aria-label="Rubriques déplacées" className={`flex items-start gap-[var(--messageinfo-gap)] rounded-[var(--messageinfo-radius)] border border-[var(--messageinfo-border)] bg-[var(--messageinfo-bg)] p-[var(--messageinfo-padding)] ${className}`} {...props}>
      <AppIcon name="info" size={24} className="shrink-0 text-[var(--messageinfo-icon)]" />
      <div className="min-w-0 flex-1">
        <h2 className="m-0 font-[family-name:var(--font-heading)] text-[14px] font-bold text-[var(--color-text-primary)]">Rubriques déplacées</h2>
        <p className="mb-4 mt-2 text-[14px] text-[var(--messageinfo-text)]">Découvrez où elles se trouvent désormais</p>
        <div className="flex flex-col items-start gap-3">
          {['Retrouver Wero', 'Retrouver Prélèvements', 'Contestation, réclamation, résiliation'].map(label => <LibappButtonLink key={label} label={label} onClick={() => onAction(label)} className="whitespace-normal! text-left text-[14px]!" />)}
        </div>
      </div>
      <LibappButtonLink label="" aria-label="Fermer Rubriques déplacées" statusIcon="Left" icon={<X size={16} aria-hidden="true" />} onClick={onDismiss} className="size-[var(--messageinfo-close-size)] shrink-0 text-[var(--messageinfo-close-icon)]" />
    </section>
  );
});

export interface TransferMenuTileProps extends ComponentPropsWithoutRef<'button'> {
  icon?: ReactNode;
}

/** Preview-only square tile: no matching official LibApp variant has been supplied. */
export const TransferMenuTile = forwardRef<HTMLButtonElement, TransferMenuTileProps>(function TransferMenuTile({ icon, children, className = '', ...props }, ref) {
  return (
    <button ref={ref} type="button" className={`flex aspect-square w-full flex-col items-center justify-center gap-3 rounded-[var(--tile-radius)] border-0 bg-[var(--color-bg-surface)] px-2 py-3 text-center text-[var(--color-text-primary)] shadow-[var(--tile-shadow)] focus-visible:outline-2 focus-visible:outline-[var(--color-border-brand-default)] ${className}`} {...props}>
      <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center">{icon}</span>
      <span className="flex min-h-10 items-center justify-center font-[family-name:var(--font-heading)] text-[14px] font-semibold leading-5">{children}</span>
    </button>
  );
});


