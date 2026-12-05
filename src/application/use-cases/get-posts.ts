import type { IPostRepository } from '@domain/repositories/post-repository.ts'

export class GetPostsUseCase {
  constructor(private readonly postRepository: IPostRepository) {}

  async execute() {
    return await this.postRepository.getAll()
  }
}
