interface IPostParams {
  title: string
  content: string
}

export class Post {
  declare public title: string
  declare public content: string
  declare public id: number
  public publishedAt: Date = new Date()

  constructor(params: IPostParams) {
    Object.assign(this, params)
  }
}
