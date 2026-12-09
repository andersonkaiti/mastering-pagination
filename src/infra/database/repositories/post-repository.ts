import type { IPaginationParams } from '@domain/common/pagination.ts'
import type { Post } from '@domain/entities/post.ts'
import type { IPostRepository } from '@domain/repositories/post-repository.ts'
import type { Database } from '../index.ts'

export class PostRepository implements IPostRepository {
  constructor(private readonly database: Database) {}

  async getAll({ cursor, perPage: limit }: IPaginationParams): Promise<Post[]> {
    const { rows: posts } = await this.database.query<Post>(
      `
        SELECT
          id,
          title,
          content,
          published_at "publishedAt"
        FROM posts
        WHERE ($1::uuid IS NULL OR id > $1)
        ORDER BY id ASC
        LIMIT $2
      `,
      [cursor, limit],
    )

    return posts
  }

  async getById(id: Post['id']): Promise<Post> {
    const {
      rows: [post],
    } = await this.database.query<Post>(
      `
        SELECT
          id,
          title,
          content,
          published_at "publishedAt"
        FROM posts
        WHERE id = $1
      `,
      [id],
    )

    return post
  }

  async create({ id, title, content }: Post): Promise<Post> {
    const post = await this.database.transaction(async (tx) => {
      const {
        rows: [post],
      } = await tx.query<Post>(
        `
          INSERT INTO posts (id, title, content)
          VALUES ($1, $2, $3)
          RETURNING
            id,
            title,
            content,
            published_at "publishedAt"
        `,
        [id, title, content],
      )

      await tx.query(
        `
          UPDATE system_summary
          SET total_count = total_count + 1
          WHERE entity = 'posts'
        `,
      )

      return post
    })

    return post
  }

  async deleteById(id: Post['id']): Promise<Post> {
    const {
      rows: [post],
    } = await this.database.query<Post>(
      `
        DELETE FROM posts
        WHERE id = $1
        RETURNING
          id,
          title,
          content,
          published_at "publishedAt"
      `,
      [id],
    )

    if (post) {
      await this.database.query(
        `
          UPDATE system_summary
          SET total_count = total_count - 1
          WHERE entity = 'posts'
        `,
      )
    }

    return post
  }

  async count(): Promise<number> {
    const {
      rows: [total],
    } = await this.database.query(
      `
        SELECT total_count FROM system_summary
        WHERE entity = 'posts'
      `,
    )

    return total.total_count
  }
}
