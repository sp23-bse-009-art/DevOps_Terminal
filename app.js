const express = require('express');
const { calculateStock } = require('./stock');

const app = express();
app.use(express.json());

const client = require('prom-client');
client.collectDefaultMetrics();

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
});

app.get('/health', (req, res) => {
  res.json({ status: 'UP', message: 'Inventory API is running' });
});

app.post('/stock', (req, res) => {
  const { quantity, sold } = req.body || {};
  try {
    res.json({ remaining: calculateStock(quantity, sold) });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.listen(3000, () => console.log('Inventory API running on port 3000'));