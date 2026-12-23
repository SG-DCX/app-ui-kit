import { describe, expect, it } from 'vitest';
import { tooltipArrowOffset } from '../lib/tooltip-arrow';

describe('Alignement de la flèche après placement de la bulle', () => {
  it('pointe vers Prélèv. à droite dans un cadre de 390 px', () => {
    expect(tooltipArrowOffset(326, 109, 265, 20)).toBeCloseTo(217 / 265 * 100);
  });
  it('garde la pointe loin du coin droit', () => {
    expect(tooltipArrowOffset(390, 109, 265, 20)).toBeCloseTo(245 / 265 * 100);
  });
  it('garde la pointe loin du coin gauche', () => {
    expect(tooltipArrowOffset(0, 16, 265, 20)).toBeCloseTo(20 / 265 * 100);
  });
  it('aligne la flèche sur un bord vertical', () => {
    expect(tooltipArrowOffset(300, 200, 160, 20)).toBe(62.5);
  });
  it('conserve le centrage pour une cible centrée', () => {
    expect(tooltipArrowOffset(148.5, 16, 265, 20)).toBe(50);
  });
  it('reste centré avant la première mesure', () => {
    expect(tooltipArrowOffset(100, 0, 0, 20)).toBe(50);
  });
});