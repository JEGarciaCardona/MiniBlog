jest.mock('../src/config/database', () => ({ query: jest.fn(), end: jest.fn() }));
const request = require('supertest');
const pool = require('../src/config/database');
const app = require('../src/app');

describe('Comments API (extra)', () => {
  beforeEach(() => pool.query.mockReset());

  test('GET /comments devuelve comentarios', async () => {
    pool.query.mockResolvedValue({ rows: [{ id: 1, content: 'Buen post' }] });
    const response = await request(app).get('/comments');
    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(1);
  });

  test('POST /comments valida los campos', async () => {
    const response = await request(app).post('/comments').send({ content: 'Hola' });
    expect(response.status).toBe(400);
    expect(pool.query).not.toHaveBeenCalled();
  });

  test('POST /comments crea comentario', async () => {
    pool.query.mockResolvedValue({ rows: [{ id: 8, post_id: 2, author_id: 1, content: 'Buen post' }] });
    const response = await request(app).post('/comments').send({
      post_id: 2, author_id: 1, content: 'Buen post'
    });
    expect(response.status).toBe(201);
    expect(response.body.id).toBe(8);
  });
});
