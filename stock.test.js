const test = require('node:test');
const assert = require('node:assert');
const { calculateStock } = require('./stock');

test('valid case: returns remaining stock', () => {
  assert.strictEqual(calculateStock(10, 3), 7);
});

test('invalid case: rejects sold greater than quantity', () => {
  assert.throws(() => calculateStock(5, 8), /sold cannot exceed quantity/);
});