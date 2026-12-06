import type { IPaginationParams } from '@domain/common/pagination.ts'
import type { Post } from '@domain/entities/post.ts'
import type { IPostRepository } from '@domain/repositories/post-repository.ts'
import type { IUseCase } from '../interfaces/use-case.ts'

interface IGetPostsInputDTO extends IPaginationParams {}

interface IGetPostsOutputDTO extends Array<Post> {}

export class GetPostsUseCase
  implements IUseCase<IPaginationParams, IGetPostsOutputDTO>
{
  constructor(private readonly postRepository: IPostRepository) {}

  async execute({ page, perPage }: IGetPostsInputDTO) {
    return await this.postRepository.getAll({
      page,
      perPage,
    })
  }
}
