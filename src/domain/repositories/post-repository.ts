import type { Post } from '@domain/entities/post.ts'

export interface IPostRepository {
  getAll(): Promise<Post[]>
  create(data: Post): Promise<Post>
}
