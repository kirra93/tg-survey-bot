import { IFlowEngine } from "../domain/flow/types"
import { ISessionStore, SessionData } from "../domain/session/types"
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
    private sessions: ISessionStore,
    private extractor: IExtractDataProcessor,
    private flowEngine: IFlowEngine
  ) {}

  async execute({ userId, text }: { userId: string; text: string }): Promise<string | null> {
    try {
      // 1. Извлечение данных
      const extracted = await this.extractor.extract(text)

      // 2. Запись в сессию / БД
      const session = await this.applyExtracted(userId, extracted)

      // 3. Определяем следующий шаг (или остаёмся)
      const flowResult = await this.flowEngine.nextStep(session, extracted)

      // 4. Обновляем шаг в сессии, если он изменился
      if (flowResult.nextStep && flowResult.nextStep !== session.currentStep) {
        session.currentStep = flowResult.nextStep
        await this.sessions.save(userId, session)
      }

      // 5. Возвращаем ответ пользователю
      return flowResult.reply || null
    } catch (error) {
      console.error("Error handling message:", error)
      return "Произошла ошибка при обработке сообщения. Попробуйте еще раз."
    }
  }

  private async applyExtracted(userId: string, items: ExtractorResult[]): Promise<SessionData> {
    let session = await this.sessions.get(userId)
    if (!session) {
      session = { currentStep: DEFAULT_STEP, data: new Map() }
    }

    for (const item of items) {
      session.data.set(item.key, item.data)
    }

    await this.sessions.save(userId, session)

    return session
  }

  async resetSession(userId: string): Promise<void> {
    await this.sessions.save(userId, { currentStep: DEFAULT_STEP, data: new Map() })
  }
}
