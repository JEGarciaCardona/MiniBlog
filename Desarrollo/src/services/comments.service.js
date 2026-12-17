const pool = require('../config/database');

async function getAll() {
  const { rows } = await pool.query(
    `SELECT c.id, c.post_id, c.author_id, c.content, c.created_at,
            a.name AS author_name
     FROM comments c JOIN authors a ON a.id = c.author_id
     ORDER BY c.id`
  );
  return rows;
}

async function create({ post_id, author_id, content }) {
  const { rows } = await pool.query(
    `INSERT INTO comments (post_id, author_id, content)
     VALUES ($1, $2, $3)
     RETURNING id, post_id, author_id, content, created_at`,
    [post_id, author_id, content.trim()]
  );
  return rows[0];
}

module.exports = { getAll, create };
