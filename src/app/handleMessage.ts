import { IFlowEngine } from "../domain/flow/types"
import { ISessionStore } from "../domain/session/types"
import { IExtractDataProcessor, ExtractorResult } from "../domain/extractor/types"
import { STEP_NAMES } from "../domain/flow/stepsEnum"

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

      // 2. извлечь данные (локальные + AI)
      const extracted = await this.extractorProcessor.extract(text);

      // 3. обновить данные
      for (const item of extracted) {
        session.data.set(item.key, item.data)
      }
      await this.sessionRepo.save(userId, session);

      // 4. FlowEngine → определяет nextStep и reply
      const result = await this.flowEngine.nextStep(session, extracted);

      // 5. обновить шаг
      if (result.nextStep) {
        session.currentStep = result.nextStep;
      }

      // 6. вернуть ответ пользователю
      return result.reply;
    } catch (error) {
      console.error("Error handling message:", error)
      return "Произошла ошибка при обработке сообщения. Попробуйте еще раз."
    }
  }
}
