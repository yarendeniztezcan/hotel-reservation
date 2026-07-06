const rates: Record<string, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 150.5,
};

const symbols: Record<string, string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
  JPY: "¥",
};

export function convertPrice(priceUSD: number, currency: string): string {
  const rate = rates[currency] || 1;
  const converted = priceUSD * rate;
  return `${symbols[currency]}${converted.toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}

export async function fetchExchangeRates(): Promise<Record<string, number>> {
  // In production: fetch from Open Exchange Rates or similar
  return rates;
}