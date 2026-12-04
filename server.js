const { total } = require('./price')
const port = process.env.PORT || 3000
require('node:http')
  .createServer((req, res) => res.end(`Total for $10.00 with 5% tax: ${total(1000, 0.05)} cents\n`))
  .listen(port, () => console.log(`listening on ${port}`))
