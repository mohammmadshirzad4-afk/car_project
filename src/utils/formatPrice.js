export const USD_TO_AFN_DEMO_RATE = 65.8;
export const KES_TO_USD_DEMO_RATE = 130.2;

export function getPriceUSD(vehicle) {
  if (vehicle.currency === "KES") return Number(vehicle.price || 0) / KES_TO_USD_DEMO_RATE;
  return Number(vehicle.priceUSD ?? vehicle.price ?? 0);
}

export function formatPrice(price, currency = "USD", locale = "en-US") {
  const amount = Number(price || 0) * (currency === "AFN" ? USD_TO_AFN_DEMO_RATE : 1);
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}
