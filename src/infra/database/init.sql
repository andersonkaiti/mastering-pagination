DROP DATABASE IF EXISTS mastering_pagination;
CREATE DATABASE mastering_pagination;

\c mastering_pagination

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
