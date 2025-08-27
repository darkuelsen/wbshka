// backend/index.cjs
const express = require('express');
const cors    = require('cors');
const path    = require('path');
const fs      = require('fs');

const cfgPath = path.join(__dirname, '..', 'config.json');
let config   = {};
if (fs.existsSync(cfgPath)) config = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));

const app  = express();
const WB   = 'https://suppliers-api.wildberries.ru'; // Content API v2
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

const toArray = d => Array.isArray(d) ? d : d?.data || [];

// 1. Сохранить API-ключ
app.post('/api/config', (req, res) => {
  const { apiKey } = req.body;
  if (!apiKey) return res.status(400).json({ error: 'apiKey обязателен' });
  config = { WB_API_KEY: apiKey };
  fs.writeFileSync(cfgPath, JSON.stringify(config, null, 2));
  res.sendStatus(204);
});

// 2. Пинг
app.get('/api/ping', async (_, res) => {
  if (!config.WB_API_KEY) return res.status(401).json({ error: 'no key' });
  const r = await fetch(`${WB}/ping`, { headers: { Authorization: config.WB_API_KEY } });
  res.status(r.status).send(await r.text());
});

// 3. Возвраты
app.get('/api/returns', async (_, res) => {
  if (!config.WB_API_KEY) return res.status(401).json([]);
  const whRes = await fetch(`${WB}/api/v3/warehouses`, {
    headers: { Authorization: config.WB_API_KEY }
  });
  const warehouses = await whRes.json();
  if (!warehouses.length) return res.json([]);
  const wid = warehouses[0].id;
  const r = await fetch(
    `${WB}/api/v3/returns?warehouseId=${wid}&dateFrom=${new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString()}&take=1000`,
    { headers: { Authorization: config.WB_API_KEY } }
  );
  res.json(toArray(await r.json()));
});

// 4. ВСЕ товары поставщика (пагинация)
app.post('/api/all-products', async (_, res) => {
  if (!config.WB_API_KEY) return res.status(401).json([]);
  let offset = 0;
  const limit = 1000;
  const all = [];
  while (true) {
    const r = await fetch(`${WB}/content/api/v2/get/cards/list`, {
      method: 'POST',
      headers: { Authorization: config.WB_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ limit, offset })
    });
    const chunk = await r.json();
    if (!chunk.data?.length) break;
    all.push(...chunk.data);
    offset += limit;
  }
  res.json(all);
});

// 5. Заглушки для approve/reject
app.post('/api/returns/:id/approve', (_, res) => res.sendStatus(200));
app.post('/api/returns/:id/reject',  (_, res) => res.sendStatus(200));

// 6. Статика
const staticPath = path.join(__dirname, '..', 'frontend', 'dist');
app.use(express.static(staticPath));
app.get('*', (_, res) => res.sendFile(path.join(staticPath, 'index.html')));

app.listen(PORT, () => console.log(`🚀  http://localhost:${PORT}`));