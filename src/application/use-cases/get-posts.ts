import type { IPost } from '@domain/entities/post.ts'
import type { IPostRepository } from '@domain/repositories/post-repository.ts'
import type { IUseCase } from '../interfaces/use-case.ts'

export class GetPostsUseCase implements IUseCase<void, IPost[]> {
  constructor(private readonly postRepository: IPostRepository) {}

  async execute() {
    return await this.postRepository.getAll()
  }
}
