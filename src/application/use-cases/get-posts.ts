import type {
  IPaginationParams,
  IPaginationResponse,
} from '@domain/common/pagination.ts'
import type { Post } from '@domain/entities/post.ts'
import type { IPostRepository } from '@domain/repositories/post-repository.ts'
import type { IUseCase } from '../interfaces/use-case.ts'

interface IGetPostsInputDTO extends IPaginationParams {}

interface IGetPostsOutputDTO extends IPaginationResponse<Post> {}

export class GetPostsUseCase
  implements IUseCase<IPaginationParams, IGetPostsOutputDTO>
{
  constructor(private readonly postRepository: IPostRepository) {}

  async execute({ cursor, perPage }: IGetPostsInputDTO) {
    const [total, posts] = await Promise.all([
      this.postRepository.count(),
      this.postRepository.getAll({
        cursor,
        perPage,
      }),
    ])

    const totalPages = Math.ceil(total / perPage)
    const nextCursor = Number(posts.at(-1)?.id)

    return {
      total,
      totalPages,
      nextCursor,
      limit: perPage,
      data: posts,
    }
  }
}
