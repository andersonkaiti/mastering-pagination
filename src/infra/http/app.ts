import fastifySwagger from '@fastify/swagger'
import fastifyApiReference from '@scalar/fastify-api-reference'
import Fastify from 'fastify'
import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
} from 'fastify-type-provider-zod'
import { errorHandler } from './error-handler.ts'
import { createPostRoute } from './routes/create-post.ts'
import { deletePostRoute } from './routes/delete-post.ts'
import { getPostsRoute } from './routes/get-posts.ts'

export const app = Fastify()

app.setSerializerCompiler(serializerCompiler)
app.setValidatorCompiler(validatorCompiler)

app.register(fastifySwagger, {
  openapi: {
    info: {
      title: 'Mastering pagination',
      version: '1.0.0',
    },
  },
  transform: jsonSchemaTransform,
})

app.register(fastifyApiReference, {
  routePrefix: '/docs',
  configuration: {
    theme: 'kepler',
  },
})

app.register(getPostsRoute)
app.register(createPostRoute)
app.register(deletePostRoute)

app.setErrorHandler(errorHandler)
