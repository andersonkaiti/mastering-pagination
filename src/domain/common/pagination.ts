export interface IPaginationParams {
  cursor: string
  perPage: number
}

export interface IPaginationResponse<T> {
  total: number
  totalPages: number
  nextCursor: string
  limit: number
  data: T[]
}
