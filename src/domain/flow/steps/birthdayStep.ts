import {StepContext, StepDefinition, Transition} from "../types"

export const birthdayStep: StepDefinition = {
    name: "birthday",
    handler: async (ctx: StepContext): Promise<Transition> => {
        const birthdayItem = ctx.session.data["birthday"] || null
        const name = ctx.session.data["name"]
        if (!birthdayItem) {
            return { reply: `Привет, ${name}! Когда твой день рождения?`, }
        }

        // // Проверяем, есть ли имя в сессии
        // const hasName = "name" in ctx.session.data

        return {
            // reply: "Чем занимается ваша компания?",
            nextStep: "company"
        }
    },
}