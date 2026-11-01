import { DeckColorKey, DeckIconKey } from '../../constants';

export interface DeckIconProps {
  icon: DeckIconKey;
  color: DeckColorKey;
  size?: 'sm' | 'md';
}
