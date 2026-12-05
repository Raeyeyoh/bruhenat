// Case codes are 6 digits (shown as "421 976"): easy to remember, read aloud and type
// on any phone, including for women who don't read Latin letters.
import crypto from 'node:crypto';

export function newCaseCode() {
  return String(crypto.randomInt(0, 1_000_000)).padStart(6, '0');
}

// Accepts "421 976", "421-976", "421976" -> "421976"
export function normaliseCaseCode(input) {
  const digits = String(input || '').replace(/\D/g, '');
  return digits.length === 6 ? digits : null;
}
