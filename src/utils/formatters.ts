export const DEFAULT_LOCALE = 'vi-VN';
export const DEFAULT_CURRENCY = 'VND';

/**
 * Formats a numeric amount into localized currency (defaults to VND in vi-VN).
 */
export function formatCurrency(
  amount: number,
  currency: string = DEFAULT_CURRENCY,
  locale: string = DEFAULT_LOCALE,
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Formats an ISO date string into a localized short date.
 * Returns an em-dash placeholder when the input cannot be parsed as a valid date.
 */
export function formatJoinDate(isoDate: string, locale: string = DEFAULT_LOCALE): string {
  const parsedDate = new Date(isoDate);

  if (Number.isNaN(parsedDate.getTime())) {
    return '—';
  }

  return parsedDate.toLocaleDateString(locale, {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
}

/**
 * Extracts up to two uppercase initials from a person's full name.
 * Uses the first and last tokens so multi-word Vietnamese names stay recognizable.
 */
export function getInitials(fullName: string): string {
  const nameTokens = fullName.trim().split(/\s+/).filter(Boolean);

  if (nameTokens.length === 0) {
    return '?';
  }

  if (nameTokens.length === 1) {
    return nameTokens[0].slice(0, 2).toUpperCase();
  }

  const firstInitial = nameTokens[0][0] ?? '';
  const lastInitial = nameTokens[nameTokens.length - 1][0] ?? '';
  return `${firstInitial}${lastInitial}`.toUpperCase();
}

/**
 * Normalizes text for accent-insensitive search across Vietnamese strings.
 */
export function normalizeSearchText(value: string): string {
  // Replace 'đ' explicitly because Unicode NFD normalization does not decompose it.
  return value
    .trim()
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}
