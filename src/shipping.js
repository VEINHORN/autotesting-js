function calculateShippingCost(weightKg, distanceKm, express = false) {
  const validWeight = Number.isFinite(weightKg)
    && weightKg > 0
    && weightKg <= 30;
  const validDistance = Number.isFinite(distanceKm)
    && distanceKm > 0
    && distanceKm <= 500;
  const validExpressFlag = typeof express === "boolean";

  if (!validWeight || !validDistance || !validExpressFlag) {
    return null;
  }

  const standardPrice = 5 + (1.5 * weightKg) + (0.1 * distanceKm);
  const finalPrice = express ? standardPrice * 1.25 : standardPrice;

  return Number(finalPrice.toFixed(2));
}

module.exports = { calculateShippingCost };
