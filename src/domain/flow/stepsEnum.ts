export const STEP_NAMES = {
  NAME: "name",
  BIRTHDAY: "birthday",
  COMPANY: "company",
} as const

export type StepName = (typeof STEP_NAMES)[keyof typeof STEP_NAMES]
