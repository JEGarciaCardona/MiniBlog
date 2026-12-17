const service = require('../services/posts.service');
const { isNonEmptyString, isValidId } = require('../utils/validation');

function validPost(body) {
  return body && isValidId(body.author_id) && isNonEmptyString(body.title) &&
    isNonEmptyString(body.content) &&
    (body.published === undefined || typeof body.published === 'boolean');
}
async function getAll(req, res, next) {
  try { res.json(await service.getAll()); } catch (error) { next(error); }
}
async function getById(req, res, next) {
  if (!isValidId(req.params.id)) return res.status(400).json({ error: 'ID inválido.' });
  try {
    const post = await service.getById(Number(req.params.id));
    if (!post) return res.status(404).json({ error: 'Post no encontrado.' });
    return res.json(post);
  } catch (error) { return next(error); }
}
async function getByAuthor(req, res, next) {
  if (!isValidId(req.params.authorId)) return res.status(400).json({ error: 'ID de autor inválido.' });
  try { return res.json(await service.getByAuthor(Number(req.params.authorId))); }
  catch (error) { return next(error); }
}
async function create(req, res, next) {
  if (!validPost(req.body)) return res.status(400).json({ error: 'author_id, title y content son obligatorios; published debe ser booleano.' });
  try { return res.status(201).json(await service.create(req.body)); }
  catch (error) { return next(error); }
}
async function update(req, res, next) {
  if (!isValidId(req.params.id)) return res.status(400).json({ error: 'ID inválido.' });
  if (!validPost(req.body)) return res.status(400).json({ error: 'author_id, title y content son obligatorios; published debe ser booleano.' });
  try {
    const post = await service.update(Number(req.params.id), req.body);
    if (!post) return res.status(404).json({ error: 'Post no encontrado.' });
    return res.json(post);
  } catch (error) { return next(error); }
}
async function remove(req, res, next) {
  if (!isValidId(req.params.id)) return res.status(400).json({ error: 'ID inválido.' });
  try {
    const removed = await service.remove(Number(req.params.id));
    if (!removed) return res.status(404).json({ error: 'Post no encontrado.' });
    return res.status(204).send();
  } catch (error) { return next(error); }
}
module.exports = { getAll, getById, getByAuthor, create, update, remove };
