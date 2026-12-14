/**
 * Règles des bannières Revive (guide « Règles Revive », proposition blanche).
 * Source unique pour le composant LibappRevive, le carrousel d'accueil et les tests.
 */

export type RevivePlacement = 'accueil' | 'connexion' | 'carte';
export type ReviveVariant = 'A' | 'B' | 'C';

export interface ReviveContent {
  hasVisual: boolean;
  tag?: string | undefined;
  title: string;
  highlight?: string | undefined;
  subtitle?: string | undefined;
  legal?: string | undefined;
  cta?: string | undefined;
}

export const REVIVE_MAX_TILES = 5;

export const REVIVE_PLACEMENTS: Record<RevivePlacement, { closable: boolean; grow: boolean }> = {
  accueil: { closable: true, grow: false },
  connexion: { closable: false, grow: true },
  carte: { closable: true, grow: true },
};

export const REVIVE_LIMITS = {
  tagWithVisual: 20,
  tagWithoutVisual: 30,
  titleWithSubtitle: 45,
  titleWithoutSubtitle: 65,
  titleWithoutVisual: 38,
  subtitle: 30,
  legal: 85,
  cta: 12,
} as const;

const NBSP = '\u00a0';
const BEFORE = '!?:;%€»';
const AFTER = '«';

/** Rend insécables les espaces avant ! ? : ; % € » et après «, sans changer le nombre de caractères. */
export function formatFrenchSpacing(value: string): string {
  return value
    .split('')
    .map((c, i) => {
      if (c !== ' ' && c !== NBSP && c !== '\u202f') return c;
      const next = value[i + 1];
      const prev = value[i - 1];
      return (next && BEFORE.includes(next)) || (prev && AFTER.includes(prev)) ? NBSP : c;
    })
    .join('');
}

const filled = (v?: string) => !!v && v.trim().length > 0;

export function reviveVariant(c: ReviveContent): ReviveVariant {
  if (!c.hasVisual) return 'C';
  return filled(c.tag) ? 'B' : 'A';
}

/** Contenu réellement affiché : champs interdits par la variante retirés, espaces formatées. */
export function resolveRevive(c: ReviveContent): { [K in keyof ReviveContent]-?: Exclude<ReviveContent[K], undefined> } {
  const v = reviveVariant(c);
  const f = (s?: string) => formatFrenchSpacing((s ?? '').trim());
  const title = f(c.title);
  const highlight = f(c.highlight);
  return {
    hasVisual: c.hasVisual,
    tag: f(c.tag),
    title,
    highlight: highlight && title.includes(highlight) ? highlight : '',
    subtitle: v === 'C' ? '' : f(c.subtitle),
    legal: v === 'C' ? f(c.legal) : '',
    cta: v === 'A' ? f(c.cta) : '',
  };
}

/** Écarts aux règles ; tableau vide quand la bannière est conforme. */
export function validateRevive(c: ReviveContent): string[] {
  const issues: string[] = [];
  const v = reviveVariant(c);
  const len = (s?: string) => (s ?? '').trim().length;
  if (!filled(c.title)) issues.push('Le titre est obligatoire.');
  if (filled(c.tag) && filled(c.cta)) issues.push('Avec un tag, pas de bouton.');
  if (filled(c.legal) && filled(c.cta)) issues.push('Avec une mention légale, pas de bouton.');
  if (v === 'C' && filled(c.cta)) issues.push('Sans visuel, pas de bouton.');
  if (v !== 'C' && filled(c.legal)) issues.push('La mention légale est réservée à la variante sans visuel.');
  const check = (label: string, value: string | undefined, max: number) => {
    if (len(value) > max) issues.push(`${label} trop long : ${len(value)} caractères pour ${max} autorisés.`);
  };
  check('Tag', c.tag, c.hasVisual ? REVIVE_LIMITS.tagWithVisual : REVIVE_LIMITS.tagWithoutVisual);
  check(
    'Titre',
    c.title,
    !c.hasVisual
      ? REVIVE_LIMITS.titleWithoutVisual
      : filled(c.subtitle)
        ? REVIVE_LIMITS.titleWithSubtitle
        : REVIVE_LIMITS.titleWithoutSubtitle,
  );
  if (v !== 'C') check('Sous-titre', c.subtitle, REVIVE_LIMITS.subtitle);
  if (v === 'C') check('Mention légale', c.legal, REVIVE_LIMITS.legal);
  if (v === 'A') check('Bouton', c.cta, REVIVE_LIMITS.cta);
  if (filled(c.highlight) && !c.title.includes(c.highlight!.trim()))
    issues.push("La partie en rouge doit reprendre des mots du titre, à l'identique.");
  return issues;
}

/** Limite du carrousel d'accueil : 5 tuiles, notifications et Revive confondues. */
export function capCarouselTiles<T>(tiles: T[]): T[] {
  return tiles.slice(0, REVIVE_MAX_TILES);
}
