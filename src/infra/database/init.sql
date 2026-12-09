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

CREATE OR REPLACE FUNCTION update_posts_total_count() RETURNS TRIGGER AS $$
  BEGIN
    IF TG_OP = 'INSERT' THEN
      UPDATE system_summary
      SET total_count = total_count + 1
      WHERE entity = 'posts';
    ELSEIF TG_OP = 'DELETE' THEN
      UPDATE system_summary
      SET total_count = total_count - 1
      WHERE entity = 'posts';
    END IF;

    RETURN NULL;
  END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_posts_total_count_trigger
AFTER INSERT OR DELETE ON posts
FOR EACH ROW EXECUTE FUNCTION update_posts_total_count();

INSERT INTO system_summary VALUES ('posts');
