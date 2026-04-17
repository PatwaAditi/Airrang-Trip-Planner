/**
 * Currency conversion logic and constants
 */

export const CURRENCIES = {
  USD: { symbol: '$', rate: 1, name: 'US Dollar' },
  INR: { symbol: '₹', rate: 83.5, name: 'Indian Rupee' },
  EUR: { symbol: '€', rate: 0.92, name: 'Euro' },
  GBP: { symbol: '£', rate: 0.79, name: 'British Pound' },
  AED: { symbol: 'د.إ', rate: 3.67, name: 'UAE Dirham' },
  JPY: { symbol: '¥', rate: 155.0, name: 'Japanese Yen' },
};

/**
 * Converts an amount from USD to the target currency
 * @param {number} amountInUSD - The amount in USD
 * @param {string} currencyCode - The target currency code
 * @param {object} rates - Dynamic rates from API (Base EUR)
 * @returns {number} - Converted amount
 */
export const convertPrice = (amountInUSD, currencyCode = 'INR', rates = null) => {
  let rate = 1;

  if (rates && rates[currencyCode] && rates['USD']) {
    rate = rates[currencyCode] / rates['USD'];
  } else {
    rate = CURRENCIES[currencyCode]?.rate || 1;
  }

  return amountInUSD * rate;
};

/**
 * Formats a price based on the selected currency and dynamic rates
 * @param {number} amountInUSD - The amount in USD (Internal base)
 * @param {string} currencyCode - The target currency code
 * @param {object} rates - Dynamic rates from API (Base EUR)
 * @returns {string} - Formatted price string
 */
export const formatPrice = (amountInUSD, currencyCode = 'INR', rates = null) => {
  const convertedAmount = convertPrice(amountInUSD, currencyCode, rates);
  
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(convertedAmount);
};
