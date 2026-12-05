export interface IUseCase<IInput = unknown, IOutput = unknown> {
  execute(data: IInput): Promise<IOutput>
}
