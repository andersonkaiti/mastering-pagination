export interface IPaginationParams {
  cursor: number
  perPage: number
}

export interface IPaginationResponse<T> {
  total: number
  totalPages: number
  nextCursor: number
  limit: number
  data: T[]
}
