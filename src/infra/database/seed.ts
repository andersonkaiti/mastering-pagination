import { randomUUIDv7 } from 'node:crypto'
import { faker } from '@faker-js/faker'
import { db } from '@infra/database/index.ts'

const TOTAL_SIZE = 100_000
const BATCH_SIZE = 1_000

console.log('🧹 Cleaning table')
await db.query(`TRUNCATE posts`)
await db.query(
  `
    UPDATE system_summary
    SET total_count = 0
    WHERE entity = 'posts'
  `,
)

for (let i = 1; i <= TOTAL_SIZE / BATCH_SIZE; i++) {
  const ids = Array.from({ length: BATCH_SIZE }, () => randomUUIDv7())
  const titles = ids.map((_) => faker.book.title())
  const contents = ids.map((_) => faker.lorem.text())

  process.stdout.write(`\r📦 ${i * BATCH_SIZE}/${TOTAL_SIZE}`)

  await db.query(
    `
      INSERT INTO posts (id, title, content)
      SELECT * FROM unnest($1::uuid[], $2::text[], $3::text[])
    `,
    [ids, titles, contents],
  )
}

console.log('\n✅ Seed executed!')
await db.instance.end()
