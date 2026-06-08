// api/index.js
import { sql } from '@vercel/postgres';
import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Helper function to run SQL queries
async function runQuery(queryText, params = []) {
  try {
    return await sql.query(queryText, params);
  } catch (error) {
    console.error('Database error:', error);
    throw error;
  }
}

// GET /api/students – fetch all students
app.get('/api/students', async (req, res) => {
  try {
    const { rows } = await runQuery('SELECT * FROM students ORDER BY name');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/students/register – save face image and embedding
app.post('/api/students/register', async (req, res) => {
  const { id, faceImage, faceEmbedding } = req.body;
  if (!id || !faceImage) {
    return res.status(400).json({ error: 'Missing id or faceImage' });
  }
  try {
    await runQuery(
      `UPDATE students SET faceRegistered = 1, faceImage = $1, faceEmbedding = $2 WHERE id = $3`,
      [faceImage, JSON.stringify(faceEmbedding), id]
    );
    const { rows } = await runQuery('SELECT * FROM students WHERE id = $1', [id]);
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/attendance – mark a student present or absent
app.post('/api/attendance', async (req, res) => {
  const { studentId, courseCode, status } = req.body;
  const date = new Date().toISOString().split('T')[0];
  try {
    await runQuery(
      `INSERT INTO attendance (studentId, courseCode, date, status) VALUES ($1, $2, $3, $4)`,
      [studentId, courseCode, date, status]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/attendance/:courseCode – get today's attendance for a course
app.get('/api/attendance/:courseCode', async (req, res) => {
  const date = new Date().toISOString().split('T')[0];
  try {
    const { rows } = await runQuery(
      `SELECT * FROM attendance WHERE courseCode = $1 AND date = $2`,
      [req.params.courseCode, date]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Export the Express app as a serverless function
export default app;