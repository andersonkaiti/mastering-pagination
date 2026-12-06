import type { IPaginationParams } from '@domain/common/pagination.ts'
import type { Post } from '@domain/entities/post.ts'
import type { IPostRepository } from '@domain/repositories/post-repository.ts'
import type { Pool } from 'pg'

export class PostRepository implements IPostRepository {
  constructor(private readonly database: Pool) {}

  async getAll({ page, perPage: limit }: IPaginationParams): Promise<Post[]> {
    const offset = (page - 1) * limit

    const { rows: posts } = await this.database.query<Post>(
      `
        SELECT * FROM posts
        OFFSET $1
        LIMIT $2
      `,
      [offset, limit],
    )

    return posts
  }

  async create({ title, content }: Post): Promise<Post> {
    const {
      rows: [post],
    } = await this.database.query<Post>(
      `
        INSERT INTO posts (title, content)
        VALUES ($1, $2)
        RETURNING *
      `,
      [title, content],
    )

    return post
  }

  async count(): Promise<number> {
    const {
      rows: [total],
    } = await this.database.query('SELECT COUNT(id) FROM posts')

    return Number(total.count)
  }
}
