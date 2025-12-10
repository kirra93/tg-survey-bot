import {StepContext, StepDefinition, Transition} from "../types"

export const doneStep: StepDefinition = {
    name: "done",
    handler: async (ctx: StepContext): Promise<Transition> => {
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