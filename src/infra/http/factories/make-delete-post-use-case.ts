import { DeletePostUseCase } from '@application/use-cases/delete-post.ts'
import { db } from '@infra/database/index.ts'
import { PostRepository } from '@infra/database/repositories/post-repository.ts'

export function makeDeletePostUseCase() {
  return new DeletePostUseCase(new PostRepository(db))
}
