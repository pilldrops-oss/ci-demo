// total adds tax to a price in cents.
exports.total = (cents, taxRate) => Math.round(cents * taxRate)
