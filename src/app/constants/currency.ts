import type { CurrencyCode } from '../types';

export const currencyOptions: { code: CurrencyCode; label: string, symbol: string }[] = [
  { code: 'USD', label: 'USD - US Dollar', symbol: '$' },
  { code: 'EUR', label: 'EUR - Euro', symbol:  '€' },
  { code: 'GBP', label: 'GBP - British Pound', symbol: '£' },
  { code: 'INR', label: 'INR - Indian Rupee', symbol: '₹' },
  { code: 'JPY', label: 'JPY - Japanese Yen', symbol: '¥' },
  { code: 'AUD', label: 'AUD - Australian Dollar', symbol: 'A$' },
  { code: 'CAD', label: 'CAD - Canadian Dollar', symbol: 'C$' },
];