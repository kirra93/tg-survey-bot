// // ---- UI adapters ----
// import { createTelegramAdapter } from "./adapters/telegram"
// // ---- App components ----
// import { MemorySessionRepo } from "./domain/session/session"
// import { ExtractDataProcessor } from "./domain/extractor/extractDataProcessor"
// import { FlowEngine } from "./domain/flow/flowEngine"
// // ---- Use cases ----
// import { HandleMessage } from "./app/handleMessage"
//
// import {NameExtractor, BirthdayExtractor, CompanyExtractor, AIExtractor} from "./domain/extractor/extractors"
// import { birthdayStep, companyStep, nameStep } from "./domain/flow/steps"
//
// import { appConfig } from "./config/config";
//
// // ----------------------
// // 1. Create dependencies (DI)
// // ----------------------
// const sessionRepo = new MemorySessionRepo()
//
// const extractor = new ExtractDataProcessor([
//   new NameExtractor(),
//   new BirthdayExtractor(),
//   new CompanyExtractor(),
//   new AIExtractor(
//     appConfig.openAIApiKey,
//     appConfig.openRouterApiUrl,
//     appConfig.openAIModel
//   ),
//   // ...
// ])
//
// const flow = new FlowEngine([
//   nameStep,
//   birthdayStep,
//   companyStep,
//   // ...
// ])
//
// const handleMessage = new HandleMessage(sessionRepo, extractor, flow)
//
// // ----------------------
// // 2. Initialize adapters
// // ----------------------
// const adapters = [
//   createTelegramAdapter(appConfig.tgBotToken, handleMessage), // Telegram (grammY)
//   // createHttpAdapter(handleMessage),  // REST API
//   // createWebsocketAdapter(handleMessage) // WS Gateway
// ]
//
// // ----------------------
// // 3. Start each adapter
// // ----------------------
// Promise.all(adapters.map((a) => a.start()))
//   .then(() => console.log("Bot started with all adapters"))
//   .catch((err) => console.error("Startup error", err))


import { createTelegramAdapter } from "./infra/adapters/telegram";

async function main() {
  const tg = createTelegramAdapter();
  await tg.start();
}

main();