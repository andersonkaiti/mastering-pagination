interface ISystemSummary {
  entity: string
}

export class SystemSummary {
  declare public entity: string
  public totalCount: number = 0

  constructor(params: ISystemSummary) {
    Object.assign(this, params)
  }
}
