import { InMemSessionRepo } from "../infra/session/inMemSessionRepo"
import { ExtractDataProcessor } from "../domain/extractor/extractDataProcessor"
import {
  AIExtractor,
  BirthdayExtractor,
  CompanyExtractor,
  NameExtractor,
} from "../domain/extractor/extractors"
import { HandleMessage } from "./handleMessage"
import { appConfig } from "../config/config"
import { FlowEngine, exampleFlow } from "../domain/flow"

export function createApp() {
  // 1. Init dependencies (DI)
  const sessionRepo = new InMemSessionRepo()

  const extractorProcessor = new ExtractDataProcessor([
    new NameExtractor(),
    new BirthdayExtractor(),
    new CompanyExtractor(),
    new AIExtractor(appConfig.openAIApiKey, appConfig.openRouterApiUrl, appConfig.openAIModel),
    // add others
  ])

  const flowEngine = new FlowEngine(exampleFlow)

  // 2. Init message handler (Business logic).
  const handleMessage = new HandleMessage(sessionRepo, extractorProcessor, flowEngine)

  return {
    sessionRepo,
    flowEngine,
    extractorProcessor,
    handleMessage,
  }
}
