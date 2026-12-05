import { env } from '@shared/config/env.ts'
import { Pool } from 'pg'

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
}

export const db = new Database().instance
