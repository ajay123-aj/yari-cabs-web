/** Strip to digits for storage and comparison */
export function normalizePhone(input: string): string {
  return input.replace(/\D/g, "");
}

export function formatPhoneDisplay(digits: string): string {
  const d = normalizePhone(digits).slice(0, 15);
  if (d.length <= 3) return d;
  if (d.length <= 6) return `${d.slice(0, 3)} ${d.slice(3)}`;
  return `${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6)}`;
}

export function isValidPhoneDigits(digits: string): boolean {
  const n = normalizePhone(digits);
  return n.length >= 10 && n.length <= 15;
}
