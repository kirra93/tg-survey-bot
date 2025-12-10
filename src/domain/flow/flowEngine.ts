import {FlowDefinition, IFlowEngine, StepContext, StepDefinition, Transition} from "./types"

/**
 * Движок для выполнения флоу сценариев
 */
export class FlowEngine implements IFlowEngine {
  constructor(private flow: FlowDefinition) {
    //
  }

  /**
   * Определяет следующий шаг на основе текущей сессии и извлеченных данных
   */
  async nextStep(context: StepContext): Promise<Transition> {
    // Определяем текущий шаг или используем точку входа
    const currentStepName = context.session.currentStep || this.flow.entry
    let step = this.flow.steps[currentStepName]

    if (!step) {
      throw new Error(
        `Step "${currentStepName}" not found in flow "${this.flow.id}". Available steps: ${Object.keys(this.flow.steps).join(", ")}`
      )
    }

    // Выполняем обработчик шага
    const transition = await step.handler(context)

    return transition
  }
}
