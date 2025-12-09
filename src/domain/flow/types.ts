import { ExtractorResult } from "../extractor/types"
import { SessionData } from "../session/types"

export type StepResult = {
  reply: string
  nextStep?: string
}

export interface IStep {
  name: string
  handle(session: SessionData, extracted: ExtractorResult[]): Promise<StepResult>
}

export interface IFlowEngine {
  nextStep(session: SessionData, extracted: ExtractorResult[]): Promise<StepResult>
}
