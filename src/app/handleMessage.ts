import { IFlowEngine } from "../domain/flow"
import { ISessionStore } from "../domain/session/types"
import { IExtractDataProcessor } from "../domain/extractor/types"
import {STEP_NAMES} from "../domain/flow/flows/exampleFlow";

const DEFAULT_STEP = STEP_NAMES.NAME

/**
 * Класс для обработки сообщения от пользователя:
 * 1. извлечение данных
 * 2. Запись в бд
 * 3. Определение следующего шага
 * 4. Возврат ответа пользователю
 */
export class HandleMessage {
  constructor(
    private sessionRepo: ISessionStore,
    private extractorProcessor: IExtractDataProcessor,
    private flowEngine: IFlowEngine
  ) {}

  async execute({ userId, text }: { userId: string; text: string }): Promise<string | null> {
    try {
      // 1. получить сессию
      let session = await this.sessionRepo.get(userId) || { currentStep: DEFAULT_STEP, data: new Map() }

      // 2. извлечь данные
      const extracted = await this.extractorProcessor.extract(text)

      // console.log("extracted", extracted)

      // 3. обновить данные
      for (const item of extracted) {
        session.data.set(item.key, item)
      }

      // console.log("session", session)

      // 4. FlowEngine определяет nextStep и reply
      const transition = await this.flowEngine.nextStep({
        session,
        extracted,
        text
      })

      // console.log("transition", transition)

      // 5. Сохранить сессию
      await this.sessionRepo.save(userId, session)

      // 6. обновить шаг
      if (transition.nextStep) {
        session.currentStep = transition.nextStep
      }

      // 7. вернуть ответ пользователю
      return transition.reply || null
    } catch (error) {
      console.error("Error handling message:", error)
      return "Произошла ошибка при обработке сообщения. Попробуйте еще раз."
    }
  }
}
