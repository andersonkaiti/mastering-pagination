import { NotFoundError } from '@application/errors/not-found.ts'
import type { FastifyReply, FastifyRequest } from 'fastify'
import { ZodError, z } from 'zod'

export function errorHandler(
  error: Error,
  _request: FastifyRequest,
  reply: FastifyReply,
) {
  console.log(error)

  if (error instanceof ZodError) {
    return reply.status(400).send(z.prettifyError(error))
  }

  if (error instanceof NotFoundError) {
    return reply.status(400).send({
      message: error.message,
    })
  }

  return reply.status(500).send(error)
}
