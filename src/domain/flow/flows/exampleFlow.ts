import { FlowDefinition } from "../types"
import {nameStep, birthdayStep, companyStep, doneStep} from "../steps";

/**
 * Основной флоу для сбора информации о пользователе
 * Собирает: имя -> день рождения -> компания
 */
export const exampleFlow: FlowDefinition = {
  id: "example_flow",
  name: "Пример флоу сбора данных",
  entry: "name",
  steps: {
    name: nameStep,
    birthday: birthdayStep,
    company: companyStep,
    done: doneStep,
  },
  // stepOrder: [
  //   "name", "birthday", "company", "done"
  // ]
}
