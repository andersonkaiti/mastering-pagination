import type { IPaginationParams } from '@domain/common/pagination.ts'
import type { Post } from '@domain/entities/post.ts'

export interface IPostRepository {
  getAll(data: IPaginationParams): Promise<Post[]>
  getById(id: Post['id']): Promise<Post>
  create(data: Post): Promise<Post>
  deleteById(id: Post['id']): Promise<Post>
  count(): Promise<number>
}
