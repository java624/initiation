import { DECK_COLOR_TOKENS, DeckColorKey } from '../constants';

type DeckColorSource = Record<
  | (typeof DECK_COLOR_TOKENS)[DeckColorKey]['main']
  | (typeof DECK_COLOR_TOKENS)[DeckColorKey]['soft'],
  string
>;

export const getDeckColors = (colors: DeckColorSource, key: DeckColorKey) => ({
  main: colors[DECK_COLOR_TOKENS[key].main],
  soft: colors[DECK_COLOR_TOKENS[key].soft],
});
