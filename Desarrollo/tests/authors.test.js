jest.mock('../src/config/database', () => ({ query: jest.fn(), end: jest.fn() }));
const request = require('supertest');
const pool = require('../src/config/database');
const app = require('../src/app');

describe('Authors API', () => {
  beforeEach(() => pool.query.mockReset());

  test('GET /authors devuelve la lista', async () => {
    pool.query.mockResolvedValue({ rows: [{ id: 1, name: 'Ana', email: 'ana@test.com' }] });
    const response = await request(app).get('/authors');
    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(1);
  });

  test('POST /authors valida campos requeridos', async () => {
    const response = await request(app).post('/authors').send({ name: '  ', email: 'no-es-email' });
    expect(response.status).toBe(400);
    expect(pool.query).not.toHaveBeenCalled();
  });

  test('POST /authors crea autor', async () => {
    pool.query.mockResolvedValue({ rows: [{ id: 2, name: 'Luis', email: 'luis@test.com' }] });
    const response = await request(app).post('/authors').send({ name: 'Luis', email: 'luis@test.com' });
    expect(response.status).toBe(201);
    expect(response.body.id).toBe(2);
  });

  test('GET /authors/:id responde 404 si no existe', async () => {
    pool.query.mockResolvedValue({ rows: [] });
    const response = await request(app).get('/authors/999');
    expect(response.status).toBe(404);
  });
});
