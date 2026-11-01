import { DeckColorKey, DeckIconKey } from '../../constants';

export interface DeckAppearancePickerProps {
  color: DeckColorKey;
  icon: DeckIconKey;
  onColorChange: (color: DeckColorKey) => void;
  onIconChange: (icon: DeckIconKey) => void;
}
