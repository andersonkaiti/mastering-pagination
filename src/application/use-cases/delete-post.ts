import { NotFoundError } from '@application/errors/not-found.ts'
import type { IUseCase } from '@application/interfaces/use-case.ts'
import type { Post } from '@domain/entities/post.ts'
import type { IPostRepository } from '@domain/repositories/post-repository.ts'

interface IDeletePostInputDTO {
  id: string
}

interface IDeletePostOutputDTO extends Post {}

export class DeletePostUseCase
  implements IUseCase<IDeletePostInputDTO, IDeletePostOutputDTO>
{
  constructor(private readonly postRepository: IPostRepository) {}

  async execute({ id }: IDeletePostInputDTO): Promise<IDeletePostOutputDTO> {
    const deletedPost = await this.postRepository.deleteById(id)

    if (!deletedPost) {
      throw new NotFoundError('Post not found')
    }

    return deletedPost
  }
}
