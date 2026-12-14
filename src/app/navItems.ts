import type { MessageKey } from '@/lib/i18n';

export interface NavItem {
  to: string;
  labelKey: MessageKey;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { to: '/', labelKey: 'nav.home' },
  { to: '/arithmetic', labelKey: 'nav.arithmetic' },
  { to: '/sql', labelKey: 'nav.sql' },
  { to: '/history', labelKey: 'nav.history' },
];
