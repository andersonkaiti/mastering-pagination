import { makeGetPostsUseCase } from '@infra/http/factories/make-get-posts-use-case.ts'
import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'

export function getPostsRoute(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().route({
    url: '/posts',
    method: 'GET',
    handler: async (_request, reply) => {
      const useCase = makeGetPostsUseCase()

      const posts = await useCase.execute()

      reply.send(posts)
    },
  })
}
