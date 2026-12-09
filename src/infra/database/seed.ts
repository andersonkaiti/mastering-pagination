import { randomUUIDv7 } from 'node:crypto'
import { db } from './index.ts'

const TOTAL = 1_000_000

const ids = Array.from({ length: TOTAL }, () => randomUUIDv7())
const titles = ids.map((_, index) => `Post ${index + 1}`)
const contents = ids.map((_, index) => `Conteúdo do post ${index + 1}`)

await db.query(`DELETE FROM posts`)
await db.query(
  `
    UPDATE system_summary
    SET total_count = $1
    WHERE entity = 'posts'
  `,
  [0],
)

await Promise.all([
  db.query(
    `
      INSERT INTO posts (id, title, content)
      SELECT * FROM unnest($1::uuid[], $2::text[], $3::text[])
    `,
    [ids, titles, contents],
  ),
  db.query(
    `
      UPDATE system_summary
      SET total_count = $1
      WHERE entity = 'posts'
    `,
    [TOTAL],
  ),
])

await db.instance.end()
