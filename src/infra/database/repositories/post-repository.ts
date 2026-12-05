import type { IPost } from '@domain/entities/post.ts'
import type {
  ICreatePost,
  IPostRepository,
} from '@domain/repositories/post-repository.ts'
import type { Pool } from 'pg'

export class PostRepository implements IPostRepository {
  constructor(private readonly database: Pool) {}

  async getAll(): Promise<IPost[]> {
    const { rows: posts } =
      await this.database.query<IPost>(`SELECT * FROM posts`)

    return posts
  }

  async create({ title, content }: ICreatePost): Promise<IPost> {
    const {
      rows: [post],
    } = await this.database.query<IPost>(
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
