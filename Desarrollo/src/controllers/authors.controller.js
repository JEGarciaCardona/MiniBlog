const service = require('../services/authors.service');
const { isNonEmptyString, isValidId } = require('../utils/validation');

async function getAll(req, res, next) {
  try { res.json(await service.getAll()); } catch (error) { next(error); }
}
async function getById(req, res, next) {
  if (!isValidId(req.params.id)) return res.status(400).json({ error: 'ID inválido.' });
  try {
    const author = await service.getById(Number(req.params.id));
    if (!author) return res.status(404).json({ error: 'Autor no encontrado.' });
    return res.json(author);
  } catch (error) { return next(error); }
}
async function create(req, res, next) {
  const { name, email, bio = null } = req.body || {};
  if (!isNonEmptyString(name) || !isNonEmptyString(email) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'name y un email válido son obligatorios.' });
  }
  try { return res.status(201).json(await service.create({ name, email, bio })); }
  catch (error) { return next(error); }
}
async function update(req, res, next) {
  const { name, email, bio = null } = req.body || {};
  if (!isValidId(req.params.id)) return res.status(400).json({ error: 'ID inválido.' });
  if (!isNonEmptyString(name) || !isNonEmptyString(email) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'name y un email válido son obligatorios.' });
  }
  try {
    const author = await service.update(Number(req.params.id), { name, email, bio });
    if (!author) return res.status(404).json({ error: 'Autor no encontrado.' });
    return res.json(author);
  } catch (error) { return next(error); }
}
async function remove(req, res, next) {
  if (!isValidId(req.params.id)) return res.status(400).json({ error: 'ID inválido.' });
  try {
    const removed = await service.remove(Number(req.params.id));
    if (!removed) return res.status(404).json({ error: 'Autor no encontrado.' });
    return res.status(204).send();
  } catch (error) { return next(error); }
}
module.exports = { getAll, getById, create, update, remove };
