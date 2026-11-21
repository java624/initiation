export interface WordLookupSearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  onSearch: (word?: string) => void;
  onClear: () => void;
  isLoading: boolean;
  suggestions: string[];
}
