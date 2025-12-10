import dotenv from "dotenv"
dotenv.config()

export interface IAppConfig {
  tgBotToken: string
  openAIApiKey: string
  openAIModel: string
  openRouterApiUrl: string
}

function getRequiredEnv(key: string): string {
  const value = process.env[key]
  if (!value) {
    throw new Error(`Required environment variable ${key} is not set`)
  }
  return value
}

function getOptionalEnv(key: string, defaultValue: string): string {
  return process.env[key] || defaultValue
}

export const appConfig: IAppConfig = {
  tgBotToken: getRequiredEnv("BOT_TOKEN"),
  openAIApiKey: getRequiredEnv("OPENAI_API_KEY"),
  openAIModel: getOptionalEnv("OPENAI_MODEL", "openai/gpt-4o-mini"),
  openRouterApiUrl: getOptionalEnv(
    "OPENROUTER_API_URL",
    "https://openrouter.ai/api/v1/chat/completions"
  ),
}
