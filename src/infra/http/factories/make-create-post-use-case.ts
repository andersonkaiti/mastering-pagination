import { CreatePostUseCase } from '@application/use-cases/create-post.ts'
import { db } from '@infra/database/index.ts'
import { PostRepository } from '@infra/database/repositories/post-repository.ts'

export function makeCreatePostUseCase() {
  return new CreatePostUseCase(new PostRepository(db))
}
