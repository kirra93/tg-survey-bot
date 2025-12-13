import { SessionData } from "../session/types"
import {ExtractorResult} from "../extractor/types";

export type StepContext = {
  session: SessionData
  extracted: ExtractorResult[]
  text: string
}

export type Transition = {
  nextStep?: string,
  reply?: string
}

export type StepHandler = (ctx: StepContext) => Promise<Transition>

export type GetMessageFunction = (ctx: StepContext) => string

// export type StepDefinition = {
//   name: string
//   question?: string
//   handler: StepHandler
//   // getMessage: GetMessageFunction
// }

export type StepDefinition = (ctx: StepContext) => Promise<Transition>

/**
 * Определение флоу - набор шагов и точка входа
 */
export type FlowDefinition = {
  id: string // Уникальный идентификатор флоу
  name: string // Человекочитаемое имя
  entry: string // Название начального шага
  steps: Record<string, StepDefinition> // Словарь шагов по имени
}

export interface IFlowEngine {
  /**
   * Определяет следующий шаг на основе текущей сессии и извлеченных данных
   */
  nextStep(context: StepContext): Promise<Transition>
}
