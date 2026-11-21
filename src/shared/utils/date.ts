/**
 * Утиліти для форматування та парсингу дат
 */

/**
 * Форматує дату (ISO рядок або YYYY-MM-DD) у формат DD.MM.YYYY
 */
export const formatDateToDisplay = (dateString?: string | null): string => {
  if (!dateString) return '–';
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
  } catch {
    return dateString;
  }
};

/**
 * Конвертує DD.MM.YYYY у YYYY-MM-DD для збереження в БД
 */
export const parseDisplayDateToIso = (displayDate?: string | null): string | null => {
  if (!displayDate) return null;
  const parts = displayDate.trim().split('.');
  if (parts.length === 3) {
    const [day, month, year] = parts;
    if (day.length === 2 && month.length === 2 && year.length === 4) {
      return `${year}-${month}-${day}`;
    }
  }
  return displayDate;
};
