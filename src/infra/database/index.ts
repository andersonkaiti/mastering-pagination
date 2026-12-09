import { env } from '@shared/config/env.ts'
import { Pool, type PoolClient, type QueryResultRow } from 'pg'

export class Database {
  private pool?: Pool

  public get instance() {
    if (!this.pool) {
      this.pool = new Pool({
        connectionString: env.DATABASE_URL,
      })
    }

    return this.pool
  }

  public query<T extends QueryResultRow>(text: string, values?: unknown[]) {
    return this.instance.query<T>(text, values)
  }

  public async transaction<T>(
    callback: (tx: PoolClient) => Promise<T>,
  ): Promise<T> {
    const client = await this.instance.connect()

    try {
      await client.query('BEGIN')

      const result = await callback(client)

      await client.query('COMMIT')

      return result
    } catch (error) {
      await client.query('ROLLBACK')

      throw error
    }
  }
}

export const db = new Database()
