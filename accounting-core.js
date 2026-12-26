// Amounts are stored as integer laari; quantities are positive whole units.
export function receive(item, quantity, unitCostLaari) {
  if (!Number.isSafeInteger(quantity) || quantity <= 0 || !Number.isSafeInteger(unitCostLaari) || unitCostLaari < 0) throw new Error('Invalid purchase');
  const value = item.valueLaari + quantity * unitCostLaari;
  if (!Number.isSafeInteger(value)) throw new Error('Amount too large');
  return { ...item, quantity: item.quantity + quantity, valueLaari: value };
}
export function sell(item, quantity) {
  if (!Number.isSafeInteger(quantity) || quantity <= 0 || quantity > item.quantity) throw new Error('Insufficient stock');
  const cost = quantity === item.quantity ? item.valueLaari : Math.round(item.valueLaari * quantity / item.quantity);
  return { item: { ...item, quantity: item.quantity - quantity, valueLaari: item.valueLaari - cost }, costLaari: cost };
}
export function tax(netLaari, basisPoints) {
  if (!Number.isSafeInteger(netLaari) || netLaari < 0 || !Number.isSafeInteger(basisPoints) || basisPoints < 0) throw new Error('Invalid tax');
  return Math.round(netLaari * basisPoints / 10000);
}
