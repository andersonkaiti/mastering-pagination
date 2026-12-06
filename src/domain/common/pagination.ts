export interface IPaginationParams {
  page: number
  perPage: number
}

export interface IPaginationResponse<T> {
  total: number
  totalPages: number
  currentPage: number
  limit: number
  data: T[]
}
