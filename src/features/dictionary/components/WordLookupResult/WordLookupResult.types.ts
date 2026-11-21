import { DeckWithStats } from '@/features/decks';
import { DictionaryEntry } from '../../types';

export interface WordLookupResultProps {
  entry: DictionaryEntry;
  decks: DeckWithStats[];
  onAddToDeck: (deckId: string, customBack?: string, customExample?: string) => Promise<boolean>;
  isAdding: boolean;
  addedDeckId: string | null;
  onSelectSynonym: (synonym: string) => void;
}
