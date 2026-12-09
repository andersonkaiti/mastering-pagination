import { makeGetPostsUseCase } from '@infra/http/factories/make-get-posts-use-case.ts'
import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import { z } from 'zod'
import { routeAdapter } from '../adapters/route-adapter.ts'

const postSchema = z.object({
  id: z.uuidv7(),
  title: z.string(),
  content: z.string(),
  publishedAt: z.date(),
})

export function getPostsRoute(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().route({
    url: '/posts',
    method: 'GET',
    schema: {
      querystring: z.object({
        cursor: z.uuidv7().optional(),
        perPage: z.coerce.number().min(1).max(50).default(10),
      }),
      response: {
        200: z.object({
          total: z.number(),
          totalPages: z.number(),
          nextCursor: z.uuidv7().nullable(),
          limit: z.number(),
          data: z.array(postSchema),
        }),
      },
    },
    handler: routeAdapter({
      useCase: makeGetPostsUseCase(),
      statusCode: 200,
    }),
  })
}
