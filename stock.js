function calculateStock(quantity, sold) {
  const isValid = (n) => Number.isInteger(n) && n >= 0;

  if (!isValid(quantity) || !isValid(sold)) {
    throw new Error('quantity and sold must be non-negative integers');
  }
  if (sold > quantity) {
    throw new Error('sold cannot exceed quantity');
  }
  return quantity - sold;
}

module.exports = { calculateStock };