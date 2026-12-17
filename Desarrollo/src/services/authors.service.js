const pool = require('../config/database');

async function getAll() {
  const { rows } = await pool.query(
    'SELECT id, name, email, bio, created_at FROM authors ORDER BY id'
  );
  return rows;
}

async function getById(id) {
  const { rows } = await pool.query(
    'SELECT id, name, email, bio, created_at FROM authors WHERE id = $1',
    [id]
  );
  return rows[0] || null;
}

async function create({ name, email, bio = null }) {
  const { rows } = await pool.query(
    'INSERT INTO authors (name, email, bio) VALUES ($1, $2, $3) RETURNING id, name, email, bio, created_at',
    [name.trim(), email.trim().toLowerCase(), bio]
  );
  return rows[0];
}

async function update(id, { name, email, bio = null }) {
  const { rows } = await pool.query(
    'UPDATE authors SET name = $1, email = $2, bio = $3 WHERE id = $4 RETURNING id, name, email, bio, created_at',
    [name.trim(), email.trim().toLowerCase(), bio, id]
  );
  return rows[0] || null;
}

async function remove(id) {
  const result = await pool.query('DELETE FROM authors WHERE id = $1', [id]);
  return result.rowCount > 0;
}

module.exports = { getAll, getById, create, update, remove };
