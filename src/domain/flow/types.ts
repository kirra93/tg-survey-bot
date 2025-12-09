// import { ExtractorResult } from "../extractor/types"
// import {SessionData} from "../session/types";

// export type StepResult = {
//   reply: string
//   nextStep?: string
// }
//
// export interface IStep {
//   name: string
//   handle(session: SessionData, extracted: ExtractorResult[]): Promise<StepResult>
// }
//
// export interface IFlowEngine {
//   nextStep(session: SessionData, extracted: ExtractorResult[]): Promise<StepResult>
// }

import { ExtractorResult } from "../extractor/types"
import {SessionData} from "../session/types"

export type StepContext = {
  session: SessionData
  extracted: ExtractorResult[]
}

export type Transition = {
  nextStep?: string
  patch?: Record<string, unknown>
  reply?: string
}

export interface StepHandler {
  (ctx: StepContext): Promise<Transition>
}

export type StepDefinition = {
  name: string
  required?: string[]     // какие ключи должны быть в session.data
  handler: StepHandler
}

export interface FlowDefinition {
  entry: string
  steps: Record<string, StepDefinition>
}