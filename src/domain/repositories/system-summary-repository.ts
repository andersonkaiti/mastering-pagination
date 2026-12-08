import type { SystemSummary } from '@domain/entities/system-summary.ts'

export interface ISystemSummaryRepository {
  incrementTotal(entity: SystemSummary): Promise<void>
  decrementTotal(entity: SystemSummary): Promise<void>
}
