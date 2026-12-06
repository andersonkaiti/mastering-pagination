import type { Post } from '@domain/entities/post.ts'
import type { IPostRepository } from '@domain/repositories/post-repository.ts'
import type { Pool } from 'pg'

export class PostRepository implements IPostRepository {
  constructor(private readonly database: Pool) {}

  async getAll(): Promise<Post[]> {
    const { rows: posts } =
      await this.database.query<Post>(`SELECT * FROM posts`)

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
}
