const assert = require('node:assert')
const { total } = require('./price')

assert.strictEqual(total(1000, 0.05), 1050)
assert.strictEqual(total(999, 0), 999)

assert.strictEqual(total(0, 0.2), 0)
console.log('all tests passed')
