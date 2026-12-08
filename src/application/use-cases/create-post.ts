import { Post } from '@domain/entities/post.ts'
import { SystemSummary } from '@domain/entities/system-summary.ts'
import type { IPostRepository } from '@domain/repositories/post-repository.ts'
import type { ISystemSummaryRepository } from '@domain/repositories/system-summary-repository.ts'
import type { IUseCase } from '../interfaces/use-case.ts'

interface ICreatePostInputDTO extends Post {}

interface ICreatePostOutputDTO extends Post {}

export class CreatePostUseCase
  implements IUseCase<ICreatePostInputDTO, ICreatePostOutputDTO>
{
  constructor(
    private readonly postRepository: IPostRepository,
    private readonly systemSummary: ISystemSummaryRepository,
  ) {}

  async execute({ title, content }: ICreatePostInputDTO) {
    const post = new Post({
      title,
      content,
    })

    const systemSummary = new SystemSummary({
      entity: 'posts',
    })

    const [createdPost] = await Promise.all([
      this.postRepository.create(post),
      this.systemSummary.incrementTotal(systemSummary),
    ])

    return createdPost
  }
}
