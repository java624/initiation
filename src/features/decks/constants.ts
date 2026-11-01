import {
  BookOpen,
  Briefcase,
  Code,
  Globe,
  GraduationCap,
  Heart,
  Lightbulb,
  LucideIcon,
  Music,
} from 'lucide-react-native';

export const DECK_COLOR_KEYS = ['purple', 'green', 'amber', 'rose', 'slate'] as const;
export type DeckColorKey = (typeof DECK_COLOR_KEYS)[number];

export const DECK_ICON_KEYS = [
  'book-open',
  'graduation-cap',
  'code',
  'globe',
  'briefcase',
  'music',
  'heart',
  'lightbulb',
] as const;
export type DeckIconKey = (typeof DECK_ICON_KEYS)[number];

export const DECK_SORT_OPTIONS = ['recent', 'name', 'due'] as const;
export type DeckSort = (typeof DECK_SORT_OPTIONS)[number];

export const DECK_SORT_LABELS: Record<DeckSort, string> = {
  recent: 'deck.sortRecent',
  name: 'deck.sortName',
  due: 'deck.sortDue',
};

export const DECK_ICONS: Record<DeckIconKey, LucideIcon> = {
  'book-open': BookOpen,
  'graduation-cap': GraduationCap,
  code: Code,
  globe: Globe,
  briefcase: Briefcase,
  music: Music,
  heart: Heart,
  lightbulb: Lightbulb,
};

// Кольори колод беруться із семантичних токенів теми (hex лише в palette.ts)
export const DECK_COLOR_TOKENS = {
  purple: { main: 'accent', soft: 'accentSubtle' },
  green: { main: 'success', soft: 'successSubtle' },
  amber: { main: 'warning', soft: 'warningSubtle' },
  rose: { main: 'danger', soft: 'dangerSubtle' },
  slate: { main: 'textSecondary', soft: 'surfaceSecondary' },
} as const;

export const DEFAULT_DECK_COLOR: DeckColorKey = 'purple';
export const DEFAULT_DECK_ICON: DeckIconKey = 'book-open';
export const DEFAULT_DECK_SORT: DeckSort = 'recent';

export const DECK_LIMITS = { NAME_MAX: 80, DESCRIPTION_MAX: 200 } as const;
export const DECK_ICON_SIZE = { sm: 18, md: 24 } as const;

export const DEFAULT_DECK_VALUES: {
  name: string;
  description: string;
  color: DeckColorKey;
  icon: DeckIconKey;
} = {
  name: '',
  description: '',
  color: DEFAULT_DECK_COLOR,
  icon: DEFAULT_DECK_ICON,
};
