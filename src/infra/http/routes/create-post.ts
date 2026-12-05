import { makeCreatePostUseCase } from '@infra/http/factories/make-create-post-use-case.ts'
import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import { z } from 'zod'
import { routeAdapter } from '../adapters/route-adapter.ts'

export function createPostRoute(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().route({
    method: 'POST',
    url: '/posts',
    schema: {
      body: z.object({
        title: z.string().min(1).max(255),
        content: z.string().min(1),
      }),
    },
    handler: routeAdapter({
      useCase: makeCreatePostUseCase(),
      statusCode: 201,
    }),
  })
}
