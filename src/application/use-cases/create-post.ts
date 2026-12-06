import { Post } from '@domain/entities/post.ts'
import type { IPostRepository } from '@domain/repositories/post-repository.ts'
import type { IUseCase } from '../interfaces/use-case.ts'

interface ICreatePostInputDTO extends Post {}

interface ICreatePostOutputDTO extends Post {}

export class CreatePostUseCase
  implements IUseCase<ICreatePostInputDTO, ICreatePostOutputDTO>
{
  constructor(private readonly postRepository: IPostRepository) {}

  async execute({ title, content }: ICreatePostInputDTO) {
    const post = new Post({
      title,
      content,
    })

    return await this.postRepository.create(post)
  }
}
