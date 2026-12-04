import Fastify from 'fastify'

export const app = Fastify()

app.get('/', (_request, reply) => {
  reply.send({ message: 'Hello, World!' })
})
