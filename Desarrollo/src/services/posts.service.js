const pool = require('../config/database');

async function getAll() {
  const { rows } = await pool.query(
    `SELECT p.id, p.author_id, p.title, p.content, p.published, p.created_at,
            a.name AS author_name, a.email AS author_email
     FROM posts p JOIN authors a ON a.id = p.author_id ORDER BY p.id`
  );
  return rows;
}

async function getById(id) {
  const { rows } = await pool.query(
    `SELECT p.id, p.author_id, p.title, p.content, p.published, p.created_at,
            a.name AS author_name, a.email AS author_email
     FROM posts p JOIN authors a ON a.id = p.author_id WHERE p.id = $1`,
    [id]
  );
  return rows[0] || null;
}

async function getByAuthor(authorId) {
  const { rows } = await pool.query(
    `SELECT p.id, p.author_id, p.title, p.content, p.published, p.created_at,
            a.name AS author_name, a.email AS author_email
     FROM posts p JOIN authors a ON a.id = p.author_id
     WHERE p.author_id = $1 ORDER BY p.id`,
    [authorId]
  );
  return rows;
}

async function create({ author_id, title, content, published = false }) {
  const { rows } = await pool.query(
    `INSERT INTO posts (author_id, title, content, published)
     VALUES ($1, $2, $3, $4)
     RETURNING id, author_id, title, content, published, created_at`,
    [author_id, title.trim(), content.trim(), published]
  );
  return rows[0];
}

async function update(id, { author_id, title, content, published = false }) {
  const { rows } = await pool.query(
    `UPDATE posts SET author_id = $1, title = $2, content = $3, published = $4
     WHERE id = $5
     RETURNING id, author_id, title, content, published, created_at`,
    [author_id, title.trim(), content.trim(), published, id]
  );
  return rows[0] || null;
}

async function remove(id) {
  const result = await pool.query('DELETE FROM posts WHERE id = $1', [id]);
  return result.rowCount > 0;
}

module.exports = { getAll, getById, getByAuthor, create, update, remove };
