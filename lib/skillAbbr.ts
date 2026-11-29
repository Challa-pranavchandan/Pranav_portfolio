/**
 * Returns a 2-character badge abbreviation for a technology name.
 * Uses `override` when provided; otherwise takes the first two characters
 * of the first word in Title-case (e.g. React -> Re, AWS -> Aw, SQL -> Sq).
 */
export function getSkillAbbr(name: string, override?: string): string {
  if (override && override.trim().length > 0) {
    return override.trim().slice(0, 2);
  }

  const trimmed = name.trim();
  if (!trimmed) return "";

  const firstWord = trimmed.split(/[\s./-]+/)[0] || trimmed;
  const firstChar = firstWord.charAt(0).toUpperCase();
  const secondChar = firstWord.charAt(1).toLowerCase();

  return `${firstChar}${secondChar}`;
}
