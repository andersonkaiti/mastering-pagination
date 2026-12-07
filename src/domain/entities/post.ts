import { randomUUIDv7 } from 'node:crypto'

interface IPostParams {
  title: string
  content: string
}

export class Post {
  declare public title: string
  declare public content: string
  public id: string = randomUUIDv7()
  public publishedAt: Date = new Date()

  constructor(params: IPostParams) {
    Object.assign(this, params)
  }
}
