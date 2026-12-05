import { GetPostsUseCase } from '@application/use-cases/get-posts.ts'
import { db } from '@infra/database/index.ts'
import { PostRepository } from '@infra/database/repositories/post-repository.ts'

export function makeGetPostsUseCase() {
  return new GetPostsUseCase(new PostRepository(db))
}
