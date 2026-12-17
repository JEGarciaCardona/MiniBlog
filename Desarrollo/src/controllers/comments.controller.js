const service = require('../services/comments.service');
const { isNonEmptyString, isValidId } = require('../utils/validation');

async function getAll(req, res, next) {
  try { res.json(await service.getAll()); } catch (error) { next(error); }
}
async function create(req, res, next) {
  const { post_id, author_id, content } = req.body || {};
  if (!isValidId(post_id) || !isValidId(author_id) || !isNonEmptyString(content)) {
    return res.status(400).json({ error: 'post_id, author_id y content son obligatorios.' });
  }
  try { return res.status(201).json(await service.create({ post_id: Number(post_id), author_id: Number(author_id), content })); }
  catch (error) { return next(error); }
}
module.exports = { getAll, create };
