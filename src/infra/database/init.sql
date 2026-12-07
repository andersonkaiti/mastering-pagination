DROP DATABASE IF EXISTS mastering_pagination;
CREATE DATABASE mastering_pagination;

\c mastering_pagination

CREATE TABLE IF NOT EXISTS posts (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255),
  content TEXT,
  published_at TIMESTAMPTZ DEFAULT NOW()
);

-- Seeding

DO $$
  BEGIN
    FOR i IN 1..1000000 LOOP
      INSERT INTO posts (title, content)
      VALUES ('Post ' || i, 'Conteúdo do post ' || i);
    END LOOP;
END $$
