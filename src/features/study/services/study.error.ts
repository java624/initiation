/** Типізована помилка роботи з даними навчання; UI показує її через ErrorState. */
export class StudyApiError extends Error {
  readonly code: string | undefined;

  constructor(message: string, code?: string) {
    super(message);
    this.name = 'StudyApiError';
    this.code = code;
  }
}
