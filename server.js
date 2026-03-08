import express from 'express';
import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const dbPath = path.join(__dirname, 'data.db');
const db = new Database(dbPath);


db.exec(`
  CREATE TABLE IF NOT EXISTS contact_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    organization TEXT,
    projectType TEXT,
    message TEXT NOT NULL,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

app.post('/api/contact', (req, res) => {
  try {
    const { name, email, organization, projectType, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const stmt = db.prepare(`
      INSERT INTO contact_messages (name, email, organization, projectType, message)
      VALUES (?, ?, ?, ?, ?)
    `);

    stmt.run(name, email, organization || '', projectType || '', message);

    res.json({ success: true });
  } catch (error) {
    console.error('Error saving contact message:', error);
    res.status(500).json({ error: 'Failed to save message' });
  }
});

app.post('/api/admin_9f0b0a5c-1b4d-4f7c-9c3e-8b2e7d9c6a41', (req, res) => {
  try {
    const { username, password } = req.body;

    if (username !== 'admin' || password !== 'JN78VGmigv:') {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const messages = db.prepare(`
      SELECT * FROM contact_messages
      ORDER BY createdAt DESC
    `).all();

    res.json({ success: true, messages });
  } catch (error) {
    console.error('Error fetching contacts:', error);
    res.status(500).json({ error: 'Failed to fetch contacts' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
