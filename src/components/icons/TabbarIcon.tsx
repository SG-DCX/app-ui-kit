import type { SVGProps } from 'react';
import HomeOutline from './tabbar/home-outline.svg?raw';
import HomeFilled from './tabbar/home-filled.svg?raw';
import TransfersOutline from './tabbar/transfers-outline.svg?raw';
import TransfersFilled from './tabbar/transfers-filled.svg?raw';
import CardsOutline from './tabbar/cards-outline.svg?raw';
import CardsFilled from './tabbar/cards-filled.svg?raw';
import SgIaOutline from './tabbar/sg-ia-outline.svg?raw';
import SgIaFilled from './tabbar/sg-ia-filled.svg?raw';
import MenuOutline from './tabbar/menu-outline.svg?raw';
import MenuFilled from './tabbar/menu-filled.svg?raw';
import ContactOutline from './tabbar/contact-outline.svg?raw';
import ContactFilled from './tabbar/contact-filled.svg?raw';

const files = {
  'home-outline': HomeOutline, 'home-filled': HomeFilled,
  'transfers-outline': TransfersOutline, 'transfers-filled': TransfersFilled,
  'cards-outline': CardsOutline, 'cards-filled': CardsFilled,
  'sg-ia-outline': SgIaOutline, 'sg-ia-filled': SgIaFilled,
  'menu-outline': MenuOutline, 'menu-filled': MenuFilled,
  'contact-outline': ContactOutline, 'contact-filled': ContactFilled,
} as const;

export type TabbarIconName = 'home' | 'transfers' | 'cards' | 'sg-ia' | 'menu' | 'contact';

export function getTabbarIconVariant(name: TabbarIconName, selected: boolean): keyof typeof files {
  return `${name}-${selected ? 'filled' : 'outline'}`;
}

interface TabbarIconProps extends SVGProps<SVGSVGElement> {
  name: TabbarIconName;
  selected: boolean;
}

/** Tracés officiels NewTabBar-SGIA.pdf, sauf `contact` : filaire officiel de la planche App, version pleine proposée au kit (à valider par DCX). */
export function TabbarIcon({ name, selected, ...props }: TabbarIconProps) {
  const variant = getTabbarIconVariant(name, selected);
  const source = files[variant].replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  return <svg viewBox="0 0 32 32" width={24} height={24} aria-hidden="true" data-icon-variant={variant} dangerouslySetInnerHTML={{ __html: source }} {...props} />;
}