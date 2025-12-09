import { IStep, StepResult } from "../types"
import { ExtractorResult } from "../../extractor/types"
import { SessionData } from "../../session/types"
import { STEP_NAMES } from "../stepsEnum"

export const birthdayStep: IStep = {
  name: STEP_NAMES.BIRTHDAY,

  async handle(session: SessionData, extracted: ExtractorResult[]): Promise<StepResult> {
    const birthdayItem = extracted.find((i) => i.key === "birthday")

    if (!birthdayItem) {
      return { reply: "Когда ваш день рождения?" }
    }

    // Проверяем, есть ли имя в сессии
    const nextStep = session.data.has(STEP_NAMES.NAME) ? STEP_NAMES.COMPANY : STEP_NAMES.NAME

    return {
      reply: "Чем занимается ваша компания?",
      nextStep,
    }
  },
}
