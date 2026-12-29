import React from 'react';
import { AppIcon } from '@/components/icons/AppIcon';
import { LibappTitle } from './LibappTitle';
import { LibappButton } from './LibappButton';
import { LibappButtonIcon } from './LibappButtonIcon';
import { Tag } from './Tag';
import { getCardIllustration, type CardType } from '@/assets/cards/catalog';

export type WidgetType =
  | 'Epargne' | 'Credit' | 'Compte' | 'Assurance' | 'Carbo' | 'Bourse' | 'Banxup'
  | 'Synoe' | 'Mandats' | 'Patrimoine' | 'Cashback' | 'Wero';

export interface WidgetAccount { label: string; number: string; amount?: string; onClick?: () => void }
export type WidgetCardVariant = 'deferred' | 'immediate';
export interface WidgetCard {
  label: string;
  number: string;
  /** Montant de la carte à débit différé ; absent pour une carte à débit immédiat. */
  amount?: string;
  /** deferred (défaut) : montant ; immediate : tag Débit immédiat et chevron. */
  variant?: WidgetCardVariant;
  tag?: string;
  cardType?: CardType;
  visual?: React.ReactNode;
  onClick?: () => void;
}
export interface WidgetService { label: string; description?: string; visual?: React.ReactNode; onClick?: () => void }
export interface WidgetAction { label: string; icon: React.ReactNode; primary?: boolean; onClick?: () => void }

export interface LibappWidgetProps extends Omit<React.ComponentPropsWithoutRef<'section'>, 'title'> {
  type: WidgetType;
  /** Titre de section (Libapp_Title H2 avec points). */
  title: string;
  onDotsClick?: () => void;
  /** Epargne, Credit, Compte : ligne du compte ou du crédit. */
  account?: WidgetAccount;
  /** Compte : cartes bancaires rattachées, affichées sous le compte. */
  cards?: WidgetCard[];
  /** Assurance, Carbo, Bourse, Banxup, Synoe, Mandats, Patrimoine, Wero : tuile service. */
  service?: WidgetService;
  /** Cashback : logo, cagnotte, remboursements en attente et bouton. */
  cashback?: { logo?: React.ReactNode; amount: string; pending: string; ctaLabel?: string; onCta?: () => void };
  /** Wero : actions sous la tuile service (Demander, QR code, Envoyer). */
  actions?: WidgetAction[];
  className?: string;
}

const head: React.CSSProperties = { fontFamily: 'var(--font-heading)' };
const body: React.CSSProperties = { fontFamily: 'var(--font-body)' };

const Divider = () => <div aria-hidden className="h-[var(--widget-border-width)] w-full bg-[var(--widget-divider)]" />;

const Label = ({ children }: { children: React.ReactNode }) => (
  <span style={head} className="truncate text-[length:var(--font-size-14)] leading-[var(--line-height-22)] font-bold text-[var(--widget-label-text)]">{children}</span>
);
const Sub = ({ children }: { children: React.ReactNode }) => (
  <span style={body} className="text-[length:var(--font-size-14)] leading-[var(--line-height-22)] text-[var(--widget-number-text)]">{children}</span>
);
const Amount = ({ value, positive = true }: { value: string; positive?: boolean }) => (
  <span style={head} className={`shrink-0 whitespace-nowrap text-[length:var(--font-size-16)] font-semibold ${positive ? 'text-[var(--widget-amount-text)]' : 'text-[var(--widget-label-text)]'}`}>{value}</span>
);

const Row = ({ onClick, children, cols, wero = false }: { onClick?: (() => void) | undefined; children: React.ReactNode; cols: string; wero?: boolean }) => {
  const cls = `grid ${cols} w-full items-center text-left ${wero ? 'gap-[var(--widget-wero-service-gap)] px-[var(--widget-padding)] py-[var(--widget-wero-service-padding-y)]' : 'gap-[var(--widget-gap)] p-[var(--widget-padding)]'}`;
  return onClick ? (
    <button type="button" onClick={onClick} className={`libapp-focus-inset rounded-[var(--widget-radius)] ${cls} cursor-pointer `}>{children}</button>
  ) : <div className={cls}>{children}</div>;
};

export const LibappWidget = React.forwardRef<HTMLElement, LibappWidgetProps>(function LibappWidget({
  type, title, onDotsClick, account, cards = [], service, cashback, actions = [], className = '', ...props
}, ref) {
  const isAccount = type === 'Epargne' || type === 'Compte' || type === 'Credit';
  return (
    <section ref={ref} aria-label={title} className={`flex w-full flex-col gap-[var(--widget-gap)] ${className}`} {...props}>
      <LibappTitle title={title} size="H2" {...(onDotsClick ? { onDotsClick } : {})} />
      <div className={`w-full overflow-hidden bg-[var(--widget-bg)] shadow-[var(--shadow-elevated)] ${type === 'Wero' ? 'rounded-[var(--widget-wero-radius)] border-0' : 'rounded-[var(--widget-radius)] border-[length:var(--widget-border-width)] border-[var(--widget-border)]'}`}>
        {isAccount && account && (
          <Row onClick={account.onClick} cols="grid-cols-[minmax(0,1fr)_auto]">
            <span className="flex min-w-0 flex-col gap-[var(--widget-text-gap)]"><Label>{account.label}</Label><Sub>{account.number}</Sub></span>
            {type === 'Credit' || !account.amount
              ? <AppIcon name="chevron-right" variant="compact" size={16} aria-hidden className="shrink-0 text-[var(--widget-chevron)]" />
              : <Amount value={account.amount} />}
          </Row>
        )}

        {type === 'Compte' && cards.map((c) => {
          const isImmediate = c.variant === 'immediate';
          return (
            <React.Fragment key={c.number}>
              <Divider />
              <Row onClick={c.onClick} cols="grid-cols-[auto_minmax(0,1fr)_auto]">
                {c.visual ?? <img src={getCardIllustration(c.cardType ?? 'Visa').url} alt={`Carte ${c.cardType ?? 'Visa'}`} width={40} height={26} className="h-[var(--widget-card-visual-height)] w-[var(--widget-card-visual-width)] shrink-0 rounded-[var(--widget-card-visual-radius)] object-contain" />}
                <span className="flex min-w-0 flex-col gap-[var(--widget-text-gap)]">
                  <Label>{c.label}</Label>
                  <span className="flex flex-wrap items-center gap-[var(--widget-tag-gap)]"><Sub>{c.number}</Sub>{(c.tag || isImmediate) && <Tag label={c.tag ?? 'Débit immédiat'} />}</span>
                </span>
                {isImmediate
                  ? <AppIcon name="chevron-right" variant="compact" size={16} aria-hidden className="shrink-0 text-[var(--widget-chevron)]" />
                  : c.amount ? <Amount value={c.amount} positive={false} /> : null}
              </Row>
            </React.Fragment>
          );
        })}

        {service && (
          <Row onClick={service.onClick} cols="grid-cols-[auto_minmax(0,1fr)_auto]" wero={type === 'Wero'}>
            <span aria-hidden className={`flex shrink-0 items-center justify-center text-[var(--widget-label-text)] ${type === 'Wero' ? 'h-[var(--widget-wero-visual-size)] w-[var(--widget-wero-visual-size)] rounded-[var(--widget-wero-radius)] bg-[var(--widget-wero-visual-bg)]' : 'h-[var(--widget-visual-size)] w-[var(--widget-visual-size)] rounded-[var(--widget-visual-radius)] bg-[var(--widget-visual-bg)]'}`}>{service.visual ?? (type === 'Wero' ? <AppIcon name="wero" size={48} /> : null)}</span>
            <span className="flex min-w-0 flex-col gap-[var(--widget-text-gap)]"><Label>{service.label}</Label>{service.description && <Sub>{service.description}</Sub>}</span>
            <AppIcon name="chevron-right" variant="compact" size={16} aria-hidden className={`shrink-0 ${type === 'Wero' ? 'text-[var(--widget-wero-chevron)]' : 'text-[var(--widget-chevron)]'}`} />
          </Row>
        )}

        {type === 'Wero' && actions.length > 0 && (
          <>
            <Divider />
            <div className="grid grid-cols-3 items-start justify-items-center px-[var(--widget-padding)] pt-[var(--widget-wero-actions-padding-top)] pb-[var(--widget-padding)]">
              {actions.map((a) => (
                <LibappButtonIcon
                  key={a.label}
                  icon={a.icon}
                  variantStyle={a.primary ? 'Primary' : 'Secondary'}
                  label={a.label}
                  onClick={a.onClick}
                />
              ))}
            </div>
          </>
        )}

        {type === 'Cashback' && cashback && (
          <div className="flex flex-col gap-[var(--widget-gap)] p-[var(--widget-padding)]">
            {cashback.logo}
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-[var(--spacing-8)]"><Label>Cagnotte</Label><Amount value={cashback.amount} /></div>
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-[var(--spacing-8)]"><Sub>Remboursements en attente</Sub><Sub>{cashback.pending}</Sub></div>
            <div className="flex justify-center">
              <LibappButton
                variant="primary"
                size="lg"
                icon={<AppIcon name="external-link" size={16} />}
                iconPosition="right"
                onClick={cashback.onCta}
              >
                {cashback.ctaLabel ?? 'Encaisser'}
              </LibappButton>
            </div>
          </div>
        )}
      </div>
    </section>
  );
});

export default LibappWidget;
