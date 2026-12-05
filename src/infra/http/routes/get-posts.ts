import { makeGetPostsUseCase } from '@infra/http/factories/make-get-posts-use-case.ts'
import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import { routeAdapter } from '../adapters/route-adapter.ts'

export function getPostsRoute(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().route({
    url: '/posts',
    method: 'GET',
    handler: routeAdapter({
      useCase: makeGetPostsUseCase(),
      statusCode: 200,
    }),
  })
}
