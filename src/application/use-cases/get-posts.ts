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

  async execute({ page, perPage }: IGetPostsInputDTO) {
    const [total, posts] = await Promise.all([
      this.postRepository.count(),
      this.postRepository.getAll({
        page,
        perPage,
      }),
    ])

    const totalPages = Math.ceil(total / perPage)

    return {
      total,
      totalPages,
      currentPage: page,
      limit: perPage,
      data: posts,
    }
  }
}
