import Fastify from 'fastify'
import {
  serializerCompiler,
  validatorCompiler,
} from 'fastify-type-provider-zod'
import { errorHandler } from './error-handler.ts'
import { createPostRoute } from './routes/create-post.ts'
import { getPostsRoute } from './routes/get-posts.ts'

export const app = Fastify()

app.setSerializerCompiler(serializerCompiler)
app.setValidatorCompiler(validatorCompiler)

app.register(getPostsRoute)
app.register(createPostRoute)

app.setErrorHandler(errorHandler)
