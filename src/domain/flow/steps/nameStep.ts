import { IStep, StepResult } from "../types"
import { ExtractorResult } from "../../extractor/types"
import { SessionData } from "../../session/types"
import { STEP_NAMES } from "../stepsEnum"

export const nameStep: IStep = {
  name: STEP_NAMES.NAME,

  async handle(_session: SessionData, extracted: ExtractorResult[]): Promise<StepResult> {
    const nameItem = extracted.find((i) => i.key === "name")

    if (!nameItem || typeof nameItem.data !== "string") {
      return { reply: "Как Вас зовут?" }
    }

    return {
      reply: `Привет, ${nameItem.data}! Когда твой день рождения?`,
      nextStep: STEP_NAMES.BIRTHDAY,
    }
  },
}
