import type { IPaginationParams } from '@domain/common/pagination.ts'
import type { Post } from '@domain/entities/post.ts'

export interface IPostRepository {
  getAll(data: IPaginationParams): Promise<Post[]>
  create(data: Post): Promise<Post>
  count(): Promise<number>
}
