import dayjs from "dayjs";
import type { TransactionType, UserProps } from "../types";

/**
 * Formats a numeric amount into a display string with optional sign and currency symbol
 * 
 * @param {number} amount - The numeric amount to format.
 * @param {TransactionType?} type - Optional transaction type ('credit' or other). If 'credit', a '+' sign is prepended; otherwise, a '-' sign is used.
 * @param {string?} symbol - Optional currency symbol to append to the formatted amount.
 * @returns {string} A formatted string representation of the amount with optional sign and symbol.
 */
export const formatAmount = (amount: number, type?: TransactionType, symbol?: string): string => {
  const sign = type === 'credit' ? '+' : '-';
  return `${type ? sign : ''} ${symbol ? symbol : ''}${amount.toFixed(2)} `;
};


/**
 * Formats a datetime string according to the specified format.
 * 
 * @param {string} datetime - The datetime string to format.
 * @param {string?} format - The format string to use. Defaults to 'YYYY-MM-DD hh:mm:ss A'.
 * @returns {string} The formatted datetime string, or the original value if datetime is falsy.
 */
export const formatDatetime = (datetime: string, format: string = 'YYYY-MM-DD hh:mm:ss A'): string => {
  if (!datetime) { return datetime; }
  return dayjs(datetime).format(format);
};

/**
 * Extract the initial form fullname or email
 *
 * @param {UserProps} user 
 * @returns {string}
 */
export const getInitial = (user: UserProps | null): string => {
  if (!user) return 'U';
  const initial = user.fullname?.[0] || user.email?.[0];
  return initial?.toUpperCase();
};