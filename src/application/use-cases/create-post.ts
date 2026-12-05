import type {
  ICreatePost,
  IPostRepository,
} from '@domain/repositories/post-repository.ts'
import type { IUseCase } from '../interfaces/use-case.ts'

interface IInput {
  title: string
  content: string
}

export class CreatePostUseCase implements IUseCase<IInput, ICreatePost> {
  constructor(private readonly postRepository: IPostRepository) {}

  async execute({ title, content }: IInput) {
    return await this.postRepository.create({
      title,
      content,
    })
  }
}
