import {StepContext, StepDefinition, Transition} from "../types";

export const nameStep: StepDefinition = {
    name: "name",
    handler: async (ctx: StepContext): Promise<Transition> => {
        const nameItem = ctx.session.data["name"] || null
        if (!nameItem || typeof nameItem.data !== "string") {
            return { reply: "Как вас зовут?" }
        }

        ctx.session.data["test"] = "testtest"

        let nextStep = "birthday"
        if ("birthday" in ctx.session.data) {
            nextStep = "company"
        }

        return {
            // reply: `Привет, ${nameItem.data}! Когда твой день рождения?`,
            nextStep: nextStep,
        }
    },
}