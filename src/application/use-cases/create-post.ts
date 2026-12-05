import type { IPostRepository } from '@domain/repositories/post-repository.ts'

interface IInput {
  title: string
  content: string
}

export class CreatePostUseCase {
  constructor(private readonly postRepository: IPostRepository) {}

  async execute({ title, content }: IInput) {
    return await this.postRepository.create({
      title,
      content,
    })
  }
}
