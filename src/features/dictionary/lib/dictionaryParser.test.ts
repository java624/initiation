import { parseDictionaryEntry, RawEntry } from './dictionaryParser';

describe('parseDictionaryEntry', () => {
  it('correctly parses word, phonetic, audio, and meanings', () => {
    const raw: RawEntry = {
      word: 'resilience',
      phonetic: '/rɪˈzɪl.jəns/',
      phonetics: [
        { text: '/rɪˈzɪl.jəns/' },
        { audio: '//ssl.gstatic.com/dictionary/static/sounds/20200429/resilience--_gb_1.mp3' },
      ],
      meanings: [
        {
          partOfSpeech: 'noun',
          definitions: [
            {
              definition: 'The capacity to recover quickly from difficulties.',
              example: 'The courage and resilience of the people.',
              synonyms: ['flexibility', 'tenacity'],
            },
          ],
        },
      ],
    };

    const parsed = parseDictionaryEntry(raw, 'resilience');

    expect(parsed.word).toBe('resilience');
    expect(parsed.phonetic).toBe('/rɪˈzɪl.jəns/');
    expect(parsed.audioUrl).toBe(
      'https://ssl.gstatic.com/dictionary/static/sounds/20200429/resilience--_gb_1.mp3',
    );
    expect(parsed.meanings).toHaveLength(1);
    expect(parsed.meanings[0].partOfSpeech).toBe('noun');
    expect(parsed.meanings[0].definitions[0].example).toBe(
      'The courage and resilience of the people.',
    );
  });

  it('handles empty meanings and phonetics gracefully', () => {
    const raw: RawEntry = {};
    const parsed = parseDictionaryEntry(raw, 'unknown');

    expect(parsed.word).toBe('unknown');
    expect(parsed.phonetic).toBeUndefined();
    expect(parsed.audioUrl).toBeUndefined();
    expect(parsed.meanings).toEqual([]);
  });
});
