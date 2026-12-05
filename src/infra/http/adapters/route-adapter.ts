import type { IUseCase } from '@application/interfaces/use-case.ts'
import type { FastifyReply, FastifyRequest } from 'fastify'

interface IRouteAdapterParams {
  useCase: IUseCase
  statusCode: number
}

export function routeAdapter({ useCase, statusCode }: IRouteAdapterParams) {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    const input = Object.assign({}, request.body, request.query, request.params)

    const output = await useCase.execute(input)

    return reply.status(statusCode).send(output)
  }
}
