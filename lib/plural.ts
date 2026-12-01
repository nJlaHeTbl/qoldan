// Counted words in RU/KK/EN: "1 отклик", "3 отклика", "5 откликов"; Kazakh nouns after numbers do not change.
export type CountLang = 'ru' | 'kk' | 'en';

/** Russian plural form for a count: one (1, 21), few (2–4, 22–24) or many (0, 5–20, 25…). */
export function ruPlural(count: number, one: string, few: string, many: string): string {
  const n = Math.abs(Math.trunc(count)) % 100;
  const last = n % 10;
  if (n >= 11 && n <= 14) return many;
  if (last === 1) return one;
  if (last >= 2 && last <= 4) return few;
  return many;
}

/** "1 отклик" / "1 ұсыныс" / "1 response". */
export function responsesLabel(lang: CountLang, count: number): string {
  if (lang === 'kk') return `${count} ұсыныс`;
  if (lang === 'en') return `${count} ${count === 1 ? 'response' : 'responses'}`;
  return `${count} ${ruPlural(count, 'отклик', 'отклика', 'откликов')}`;
}

/** Line for other providers when a request already has responses. */
export function responsesReceivedLabel(lang: CountLang, count: number): string {
  if (lang === 'kk') return `${count} ұсыныс түсті`;
  if (lang === 'en') return `${count} ${count === 1 ? 'response' : 'responses'} already received`;
  return `${count} ${ruPlural(count, 'отклик уже получен', 'отклика уже получено', 'откликов уже получено')}`;
}
