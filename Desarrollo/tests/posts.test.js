jest.mock('../src/config/database', () => ({ query: jest.fn(), end: jest.fn() }));
const request = require('supertest');
const pool = require('../src/config/database');
const app = require('../src/app');

describe('Posts API', () => {
  beforeEach(() => pool.query.mockReset());

  test('GET /posts devuelve publicaciones', async () => {
    pool.query.mockResolvedValue({ rows: [{ id: 1, title: 'Hola', author_id: 1 }] });
    const response = await request(app).get('/posts');
    expect(response.status).toBe(200);
    expect(response.body[0].title).toBe('Hola');
  });

  test('POST /posts valida datos obligatorios', async () => {
    const response = await request(app).post('/posts').send({ title: 'Sin autor' });
    expect(response.status).toBe(400);
    expect(pool.query).not.toHaveBeenCalled();
  });

  test('POST /posts crea publicación', async () => {
    pool.query.mockResolvedValue({ rows: [{ id: 5, author_id: 1, title: 'Nuevo', content: 'Texto', published: false }] });
    const response = await request(app).post('/posts').send({
      author_id: 1, title: 'Nuevo', content: 'Texto'
    });
    expect(response.status).toBe(201);
    expect(response.body.id).toBe(5);
  });

  test('GET /posts/author/:authorId devuelve posts del autor', async () => {
    pool.query.mockResolvedValue({ rows: [{ id: 1, author_id: 3, author_name: 'Ana' }] });
    const response = await request(app).get('/posts/author/3');
    expect(response.status).toBe(200);
    expect(response.body[0].author_name).toBe('Ana');
  });
});
test('GET /posts/:id devuelve una publicación', async () => {
  pool.query.mockResolvedValue({
    rows: [{ id: 1, author_id: 1, title: 'Hola', content: 'Texto', published: true }]
  });

  const response = await request(app).get('/posts/1');

  expect(response.status).toBe(200);
  expect(response.body.title).toBe('Hola');
});

test('PUT /posts/:id actualiza una publicación', async () => {
  pool.query.mockResolvedValue({
    rows: [{ id: 1, author_id: 1, title: 'Actualizado', content: 'Nuevo texto', published: true }]
  });

  const response = await request(app).put('/posts/1').send({
    author_id: 1,
    title: 'Actualizado',
    content: 'Nuevo texto',
    published: true
  });

  expect(response.status).toBe(200);
  expect(response.body.title).toBe('Actualizado');
});

test('DELETE /posts/:id elimina una publicación', async () => {
  pool.query.mockResolvedValue({ rowCount: 1 });

  const response = await request(app).delete('/posts/1');

  expect(response.status).toBe(204);
});