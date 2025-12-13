import {FlowDefinition, StepContext, Transition} from "../types"

export enum STEP_NAMES {
  NAME = 'name',
  BIRTHDAY = 'birthday',
  COMPANY = 'company',
  DONE = 'done',
}

/**
 * Основной флоу для сбора информации о пользователе
 * Собирает: имя -> день рождения -> компания
 */
export const exampleFlow: FlowDefinition = {
  id: "example_flow",
  name: "Пример флоу сбора данных",
  entry: "name",
  steps: {
    name: async (ctx: StepContext): Promise<Transition> => {
      const nameItem = ctx.session.data["name"] || null
      if (!nameItem || typeof nameItem.data !== "string") {
        return { reply: "Как вас зовут?" }
      }

      let nextStep = "birthday"
      if ("birthday" in ctx.session.data) {
        nextStep = "company"
      }

      return {
        reply: nextStep === 'birthday' ? `Привет, ${nameItem.data}! Когда твой день рождения?` : 'Чем занимается ваша компания?',
        nextStep: nextStep,
      }
    },
    birthday: async (ctx: StepContext): Promise<Transition> => {
      const birthdayItem = ctx.session.data["birthday"] || null
      const name = ctx.session.data["name"].data
      if (!birthdayItem) {
        return {reply: `Привет, ${name}! Когда твой день рождения?`,}
      }

      let nextStep = "company"
      if ("company" in ctx.session.data) {
        nextStep = "done"
      }

      return {
        reply: nextStep === "company" ? "Чем занимается ваша компания?" : "Окей, записал) Флоу завершен.",
        nextStep: nextStep
      }
    },
    company: async (ctx: StepContext): Promise<Transition> => {
      const companyItem = ctx.session.data["company"] || null

      if (!companyItem || typeof companyItem.data !== "string") {
        return { reply: "Чем занимается ваша компания?" }
      }

      return {
        reply: "Окей, записал) Флоу завершен.",
        nextStep: "done",
      }
    },
    done: async (ctx: StepContext): Promise<Transition> => {
      const {name, birthday, company} = ctx.session.data

      const summary = [
        name && `Имя: ${name}`,
        birthday && `День рождения: ${JSON.stringify(birthday)}`,
        company && `Компания: ${company}`,
      ]
          .filter(Boolean)
          .join("\n")

      return {
        reply: `Спасибо за информацию!\n\n${summary}\n\nФлоу завершен.`,
      }
    }
  }
}
