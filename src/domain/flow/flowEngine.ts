import { ExtractorResult } from "../extractor/types"
import { IStep, StepResult, IFlowEngine } from "./types"
import { SessionData } from "../session/types"

/**
 * Simple flow implementation. Need to be extended in future.
 */
export class FlowEngine implements IFlowEngine {
  private steps: Map<string, IStep>

  constructor(steps: IStep[]) {
    this.steps = new Map()
    for (const step of steps) {
      this.steps.set(step.name, step)
    }
  }

  async nextStep(session: SessionData, extracted: ExtractorResult[]): Promise<StepResult> {
    const step = this.steps.get(session.currentStep)

    if (!step) {
      throw new Error(`Step ${session.currentStep} not found in flow`)
    }

    const result = await step.handle(session, extracted)

    return {
      reply: result.reply,
      nextStep: result.nextStep,
    }
  }
}
