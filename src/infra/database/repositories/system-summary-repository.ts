import type { SystemSummary } from '@domain/entities/system-summary.ts'
import type { ISystemSummaryRepository } from '@domain/repositories/system-summary-repository.ts'
import type { Pool } from 'pg'

export class SystemSummaryRepository implements ISystemSummaryRepository {
  constructor(private readonly database: Pool) {}

  async incrementTotal({ entity }: SystemSummary): Promise<void> {
    await this.database.query(
      `
        UPDATE system_summary
        SET total_count = total_count + 1
        WHERE entity = $1;
      `,
      [entity],
    )
  }

  async decrementTotal({ entity }: SystemSummary): Promise<void> {
    await this.database.query(
      `
        UPDATE system_summary
        SET total_count = total_count - 1
        WHERE entity = $1;
      `,
      [entity],
    )
  }
}
