import { db } from '@infra/database/index.ts'
import Fastify from 'fastify'

export const app = Fastify()

app.get('/', async (_request, reply) => {
  const { rows: posts } = await db.query('SELECT * FROM posts')

  reply.send({ posts })
})
