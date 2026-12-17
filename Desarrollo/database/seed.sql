INSERT INTO authors (name, email, bio)
VALUES
  ('Ana Pérez', 'ana@example.com', 'Autora de tecnología y aprendizaje.'),
  ('Carlos Gómez', 'carlos@example.com', 'Le gusta escribir sobre desarrollo.')
ON CONFLICT (email) DO NOTHING;

INSERT INTO posts (author_id, title, content, published)
SELECT id, 'Bienvenidos a MiniBlog', 'Esta es la primera publicación de ejemplo.', TRUE
FROM authors WHERE email = 'ana@example.com'
AND NOT EXISTS (SELECT 1 FROM posts WHERE title = 'Bienvenidos a MiniBlog');

INSERT INTO posts (author_id, title, content, published)
SELECT id, 'Aprendiendo backend', 'Una API conecta aplicaciones y datos.', FALSE
FROM authors WHERE email = 'carlos@example.com'
AND NOT EXISTS (SELECT 1 FROM posts WHERE title = 'Aprendiendo backend');
