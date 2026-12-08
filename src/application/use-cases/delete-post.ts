import { NotFoundError } from '@application/errors/not-found.ts'
import type { IUseCase } from '@application/interfaces/use-case.ts'
import type { Post } from '@domain/entities/post.ts'
import { SystemSummary } from '@domain/entities/system-summary.ts'
import type { IPostRepository } from '@domain/repositories/post-repository.ts'
import type { ISystemSummaryRepository } from '@domain/repositories/system-summary-repository.ts'

interface IDeletePostInputDTO {
  id: string
}

interface IDeletePostOutputDTO extends Post {}

export class DeletePostUseCase
  implements IUseCase<IDeletePostInputDTO, IDeletePostOutputDTO>
{
  constructor(
    private readonly postRepository: IPostRepository,
    private readonly systemSummaryRepository: ISystemSummaryRepository,
  ) {}

  async execute({ id }: IDeletePostInputDTO): Promise<IDeletePostOutputDTO> {
    const postExists = await this.postRepository.getById(id)

    if (!postExists) {
      throw new NotFoundError('Post not found')
    }

    const systemSummary = new SystemSummary({
      entity: 'posts',
    })

    const [post] = await Promise.all([
      this.postRepository.deleteById(id),
      this.systemSummaryRepository.decrementTotal(systemSummary),
    ])

    return post
  }
}
