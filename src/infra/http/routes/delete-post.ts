import { makeDeletePostUseCase } from '@infra/http/factories/make-delete-post-use-case.ts'
import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import { z } from 'zod'
import { routeAdapter } from '../adapters/route-adapter.ts'

export function deletePostRoute(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().route({
    method: 'DELETE',
    url: '/posts/:id',
    schema: {
      params: z.object({
        id: z.uuidv7(),
      }),
    },
    handler: routeAdapter({
      useCase: makeDeletePostUseCase(),
      statusCode: 200,
    }),
  })
}
