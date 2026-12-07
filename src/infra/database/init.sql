DROP DATABASE IF EXISTS mastering_pagination;
CREATE DATABASE mastering_pagination;

\c mastering_pagination

CREATE TABLE IF NOT EXISTS posts (
  id UUID PRIMARY KEY,
  title VARCHAR(255),
  content TEXT,
  published_at TIMESTAMPTZ DEFAULT NOW()
);
