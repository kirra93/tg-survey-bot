import { IStep, StepResult } from "../types"
import { ExtractorResult } from "../../extractor/types"
import { STEP_NAMES } from "../stepsEnum"
import {SessionData} from "../../session/types";

export const companyStep: IStep = {
  name: STEP_NAMES.COMPANY,

  async handle(_session: SessionData, extracted: ExtractorResult[]): Promise<StepResult> {
    const companyItem = extracted.find((i) => i.key === "company")

    if (!companyItem || typeof companyItem.data !== "string") {
      return { reply: "Чем занимается ваша компания?" }
    }

    return {
      reply: "Окей, записал) Флоу завершен.",
    }
  },
}
