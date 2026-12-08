DROP DATABASE IF EXISTS mastering_pagination;
CREATE DATABASE mastering_pagination;

\c mastering_pagination

CREATE TABLE IF NOT EXISTS posts (
  id UUID PRIMARY KEY,
  title VARCHAR(255),
  content TEXT,
  published_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS system_summary (
  entity VARCHAR(100) PRIMARY KEY,
  total_count INTEGER DEFAULT 0
);

INSERT INTO system_summary VALUES ('posts');
