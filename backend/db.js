const path = require('path');
const Database = require('better-sqlite3');

const dbPath = path.join(__dirname, 'database.sqlite');
const db = new Database(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT DEFAULT '',
    category TEXT DEFAULT 'General',
    venue TEXT DEFAULT '',
    date_time TEXT DEFAULT '',
    price REAL DEFAULT 0,
    status TEXT DEFAULT 'upcoming',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

const { count } = db.prepare('SELECT COUNT(*) AS count FROM items').get();
if (count === 0) {
  const insert = db.prepare(`
    INSERT INTO items (title, description, category, venue, date_time, price, status)
    VALUES (@title, @description, @category, @venue, @date_time, @price, @status)
  `);

  const seedRows = [
    {
      title: 'AI & Cloud Summit 2026',
      description: 'Hands-on workshops, keynote sessions on Generative AI, and cloud architecture.',
      category: 'Tech',
      venue: 'Chennai Trade Centre, Hall B',
      date_time: '2026-12-22T09:30',
      price: 499,
      status: 'upcoming'
    },
    {
      title: 'Startup Founders Meetup',
      description: 'Pitch your ideas, meet angel investors, and connect with fellow founders.',
      category: 'Business',
      venue: 'Tidel Park Auditorium, Coimbatore',
      date_time: '2026-12-28T17:00',
      price: 0,
      status: 'upcoming'
    }
  ];

  const seedMany = db.transaction((rows) => {
    for (const row of rows) {
      insert.run(row);
    }
  });
  seedMany(seedRows);
}

module.exports = db;
