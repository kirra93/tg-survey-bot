import {StepContext, StepDefinition, Transition} from "../types";

export const companyStep: StepDefinition = {
    name: "company",
    handler: async (ctx: StepContext): Promise<Transition> => {
        const companyItem = ctx.session.data["company"] || null

        if (!companyItem || typeof companyItem.data !== "string") {
            return { reply: "Чем занимается ваша компания?" }
        }

        return {
            reply: "Окей, записал) Флоу завершен.",
            nextStep: "done",
        }
    },
}