import type { IPost } from '@domain/entities/post.ts'

export interface ICreatePost extends Pick<IPost, 'title' | 'content'> {}

export interface IPostRepository {
  getAll(): Promise<IPost[]>
  create(data: ICreatePost): Promise<IPost>
}
