import type { Post } from '@domain/entities/post.ts'
import type { IPostRepository } from '@domain/repositories/post-repository.ts'
import type { IUseCase } from '../interfaces/use-case.ts'

interface IGetPostsOutputDTO extends Array<Post> {}

export class GetPostsUseCase implements IUseCase<void, IGetPostsOutputDTO> {
  constructor(private readonly postRepository: IPostRepository) {}

  async execute() {
    return await this.postRepository.getAll()
  }
}
