import type { IPaginationParams } from '@domain/common/pagination.ts'
import type { Post } from '@domain/entities/post.ts'
import type { IPostRepository } from '@domain/repositories/post-repository.ts'
import type { Pool } from 'pg'

export class PostRepository implements IPostRepository {
  constructor(private readonly database: Pool) {}

  async getAll({
    cursor = 0,
    perPage: limit,
  }: IPaginationParams): Promise<Post[]> {
    const { rows: posts } = await this.database.query<Post>(
      `
        SELECT
          id,
          title,
          content,
          published_at "publishedAt"
        FROM posts
        WHERE id > $1
        ORDER BY id ASC
        LIMIT $2
      `,
      [cursor, limit],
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
