import type { Challenge } from '@/services/catalogueService';

type Fraction = { numerator: bigint; denominator: bigint };

function decimal(value: string): Fraction | null {
  if (!/^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(value)) return null;
  const normalized = value.replace(',', '.');
  const [whole, digits = ''] = normalized.split('.');
  const negative = normalized.startsWith('-');
  const magnitude = (whole.replace(/^[+-]/, '') || '0') + digits;
  return {
    numerator: BigInt(magnitude) * BigInt(negative ? -1 : 1),
    denominator: BigInt(10) ** BigInt(digits.length),
  };
}

export function parseNumber(value: string): Fraction | null {
  const compact = value.replace(/\s/g, '');
  if (!compact || compact.length > 20) return null;
  const parts = compact.split('/');
  if (parts.length > 2) return null;
  const top = decimal(parts[0]);
  const bottom = parts.length === 2 ? decimal(parts[1]) : decimal('1');
  if (!top || !bottom || bottom.numerator === BigInt(0)) return null;
  return {
    numerator: top.numerator * bottom.denominator,
    denominator: top.denominator * bottom.numerator,
  };
}

function equivalentNumbers(left: string, right: string): boolean {
  const a = parseNumber(left);
  const b = parseNumber(right);
  return !!a && !!b && a.numerator * b.denominator === b.numerator * a.denominator;
}

export function isNumericChallenge(challenge: Challenge): boolean {
  return challenge.kind === 'Texte' && !!parseNumber(challenge.expected_answer);
}

export function validateAnswer(challenge: Challenge, answer: string): string | null {
  if (!answer.trim()) return 'Saisis une réponse avant de valider.';
  if (isNumericChallenge(challenge) && !parseNumber(answer)) {
    return 'Saisis un nombre ou une fraction valide, en 20 caractères maximum.';
  }
  return null;
}

export function isCorrectAnswer(challenge: Challenge, answer: string): boolean {
  if (challenge.kind === 'Choix multiple') return answer === challenge.expected_answer;
  const forms = [challenge.expected_answer, ...(challenge.accepted_forms ?? [])];
  if (isNumericChallenge(challenge)) {
    return forms.some((form) => equivalentNumbers(answer, form));
  }
  const normalize = (value: string) => value.trim().replace(/\s+/g, ' ').toLocaleLowerCase('fr');
  return forms.some((form) => normalize(answer) === normalize(form));
}
