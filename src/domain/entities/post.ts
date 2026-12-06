import { randomUUID } from 'node:crypto'

interface IPostParams {
  title: string
  content: string
}

export class Post {
  declare public title: string
  declare public content: string
  public id: string = randomUUID()
  public publishedAt: Date = new Date()

  constructor(params: IPostParams) {
    Object.assign(this, params)
  }
}
