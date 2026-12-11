const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/items', (req, res) => {
  const items = db.prepare('SELECT * FROM items ORDER BY id DESC').all();
  res.json(items);
});

app.post('/api/items', (req, res) => {
  const { title, description = '', category = 'General', venue = '', date_time = '', price = 0, status = 'upcoming' } = req.body || {};

  if (typeof title !== 'string' || title.trim().length === 0) {
    return res.status(400).json({ error: 'title is required and must be a non-empty string' });
  }

  const info = db.prepare(`
    INSERT INTO items (title, description, category, venue, date_time, price, status)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(title.trim(), description, category, venue, date_time, Number(price) || 0, status);

  const created = db.prepare('SELECT * FROM items WHERE id = ?').get(info.lastInsertRowid);
  res.status(201).json(created);
});

app.delete('/api/items/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid item id' });
  }

  const info = db.prepare('DELETE FROM items WHERE id = ?').run(id);
  if (info.changes === 0) {
    return res.status(404).json({ error: 'Item not found' });
  }

  res.json({ deleted: true, id });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
